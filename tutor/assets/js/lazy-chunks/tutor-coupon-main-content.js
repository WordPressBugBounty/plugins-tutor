"use strict";(self["rspackChunktutor"]=self["rspackChunktutor"]||[]).push([[199],{46975(e,t,r){/* import */var n=r(91211);/* import */var i=/*#__PURE__*/r.n(n);/* import */var o=r(69668);/* import */var a=/*#__PURE__*/r.n(o);// Imports
var s=a()(i());// Module
s.push([e.id,`/* Variables declaration */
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
/* export default */const l=s;r.d(t,{},{A:l})},69668(e){/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/e.exports=function(e){var t=[];// return the list of modules as css string
t.toString=function t(){return this.map(function(t){var r="";var n=typeof t[5]!=="undefined";if(t[4]){r+="@supports (".concat(t[4],") {")}if(t[2]){r+="@media ".concat(t[2]," {")}if(n){r+="@layer".concat(t[5].length>0?" ".concat(t[5]):""," {")}r+=e(t);if(n){r+="}"}if(t[2]){r+="}"}if(t[4]){r+="}"}return r}).join("")};// import a list of modules into the list
t.i=function e(e,r,n,i,o){if(typeof e==="string"){e=[[null,e,undefined]]}var a={};if(n){for(var s=0;s<this.length;s++){var l=this[s][0];if(l!=null){a[l]=true}}}for(var c=0;c<e.length;c++){var d=[].concat(e[c]);if(n&&a[d[0]]){continue}if(typeof o!=="undefined"){if(typeof d[5]==="undefined"){d[5]=o}else{d[1]="@layer".concat(d[5].length>0?" ".concat(d[5]):""," {").concat(d[1],"}");d[5]=o}}if(r){if(!d[2]){d[2]=r}else{d[1]="@media ".concat(d[2]," {").concat(d[1],"}");d[2]=r}}if(i){if(!d[4]){d[4]="".concat(i)}else{d[1]="@supports (".concat(d[4],") {").concat(d[1],"}");d[4]=i}}t.push(d)}};return t}},91211(e){e.exports=function(e){return e[1]}},45703(e){var t=[];function r(e){var r=-1;for(var n=0;n<t.length;n++){if(t[n].identifier===e){r=n;break}}return r}function n(e,n){var o={};var a=[];for(var s=0;s<e.length;s++){var l=e[s];var c=n.base?l[0]+n.base:l[0];var d=o[c]||0;var u="".concat(c," ").concat(d);o[c]=d+1;var f=r(u);var p={css:l[1],media:l[2],sourceMap:l[3],supports:l[4],layer:l[5]};if(f!==-1){t[f].references++;t[f].updater(p)}else{var v=i(p,n);n.byIndex=s;t.splice(s,0,{identifier:u,updater:v,references:1})}a.push(u)}return a}function i(e,t){var r=t.domAPI(t);r.update(e);var n=function t(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap&&t.supports===e.supports&&t.layer===e.layer){return}r.update(e=t)}else{r.remove()}};return n}e.exports=function(e,i){i=i||{};e=e||[];var o=n(e,i);return function e(e){e=e||[];for(var a=0;a<o.length;a++){var s=o[a];var l=r(s);t[l].references--}var c=n(e,i);for(var d=0;d<o.length;d++){var u=o[d];var f=r(u);if(t[f].references===0){t[f].updater();t.splice(f,1)}}o=c}}},56040(e){var t={};/* istanbul ignore next  */function r(e){if(typeof t[e]==="undefined"){var r=document.querySelector(e);// Special case to return head of iframe instead of iframe itself
if(window.HTMLIFrameElement&&r instanceof window.HTMLIFrameElement){try{// This will throw an exception if access to iframe is blocked
// due to cross-origin restrictions
r=r.contentDocument.head}catch(e){// istanbul ignore next
r=null}}t[e]=r}return t[e]}/* istanbul ignore next  */function n(e,t){var n=r(e);if(!n){throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.")}n.appendChild(t)}e.exports=n},4003(e){/* istanbul ignore next  */function t(e){var t=document.createElement("style");e.setAttributes(t,e.attributes);e.insert(t,e.options);return t}e.exports=t},14735(e,t,r){/* istanbul ignore next  */function n(e){var t=true?r.nc:0;if(t){e.setAttribute("nonce",t)}}e.exports=n},15588(e){/* istanbul ignore next  */function t(e,t,r){var n="";if(r.supports){n+="@supports (".concat(r.supports,") {")}if(r.media){n+="@media ".concat(r.media," {")}var i=typeof r.layer!=="undefined";if(i){n+="@layer".concat(r.layer.length>0?" ".concat(r.layer):""," {")}n+=r.css;if(i){n+="}"}if(r.media){n+="}"}if(r.supports){n+="}"}var o=r.sourceMap;if(o&&typeof btoa!=="undefined"){n+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")}// For old IE
/* istanbul ignore if  */t.styleTagTransform(n,e,t.options)}function r(e){// istanbul ignore if
if(e.parentNode===null){return false}e.parentNode.removeChild(e)}/* istanbul ignore next  */function n(e){if(typeof document==="undefined"){return{update:function e(){},remove:function e(){}}}var n=e.insertStyleElement(e);return{update:function r(r){t(n,e,r)},remove:function e(){r(n)}}}e.exports=n},27888(e){/* istanbul ignore next  */function t(e,t){if(t.styleSheet){t.styleSheet.cssText=e}else{while(t.firstChild){t.removeChild(t.firstChild)}t.appendChild(document.createTextNode(e))}}e.exports=t},97162(e,t,r){// ESM COMPAT FLAG
r.r(t);// EXPORTS
r.d(t,{"default":()=>/* binding */fM});// NAMESPACE OBJECT: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/custom-components.js
var n={};r.r(n);r.d(n,{Button:()=>du,CaptionLabel:()=>df,Chevron:()=>dp,Day:()=>dv,DayButton:()=>dh,Dropdown:()=>dm,DropdownNav:()=>dg,Footer:()=>db,Month:()=>dy,MonthCaption:()=>d_,MonthGrid:()=>dw,Months:()=>dx,MonthsDropdown:()=>dY,Nav:()=>dI,NextMonthButton:()=>dT,Option:()=>dD,PreviousMonthButton:()=>dM,Root:()=>dC,Select:()=>dO,Week:()=>dE,WeekNumber:()=>dF,WeekNumberHeader:()=>dL,Weekday:()=>dH,Weekdays:()=>dS,Weeks:()=>dN,YearsDropdown:()=>dW});// NAMESPACE OBJECT: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/index.js
var i={};r.r(i);r.d(i,{formatCaption:()=>dj,formatDay:()=>dz,formatMonthCaption:()=>dB,formatMonthDropdown:()=>dV,formatWeekNumber:()=>dG,formatWeekNumberHeader:()=>dq,formatWeekdayName:()=>dU,formatYearCaption:()=>d$,formatYearDropdown:()=>dQ});// NAMESPACE OBJECT: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/index.js
var o={};r.r(o);r.d(o,{labelCaption:()=>d1,labelDay:()=>dJ,labelDayButton:()=>dX,labelGrid:()=>d0,labelGridcell:()=>d2,labelMonthDropdown:()=>d6,labelNav:()=>d4,labelNext:()=>d3,labelPrevious:()=>d8,labelWeekNumber:()=>d9,labelWeekNumberHeader:()=>ue,labelWeekday:()=>d7,labelYearDropdown:()=>ut});// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js
var a=r(52639);// EXTERNAL MODULE: ./node_modules/.pnpm/@emotion+react@11.14.0_@types+react@18.3.1_react@18.3.1/node_modules/@emotion/react/dist/emotion-react.browser.esm.js
var s=r(42771);// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/Container.tsx
var l=r(78219);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/styles.ts
var c=r(13448);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread.js
var d=r(73229);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_spread_props.js
var u=r(65880);// EXTERNAL MODULE: ./node_modules/.pnpm/react-hook-form@7.91.0_@types+react@18.3.1_react@18.3.1/node_modules/react-hook-form/dist/index.esm.mjs
var f=r(4688);// EXTERNAL MODULE: external "wp.i18n"
var p=r(12470);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_tagged_template_literal.js
var v=r(87385);// EXTERNAL MODULE: external "React"
var h=r(41594);var m=/*#__PURE__*/r.n(h);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/typography.ts
var g=r(81547);// EXTERNAL MODULE: ./assets/src/js/v3/shared/controls/Show.tsx
var b=r(59189);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/SVGIcon.tsx
var y=r(46225);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_sliced_to_array.js
var _=r(86686);// EXTERNAL MODULE: ./node_modules/.pnpm/@react-spring+web@9.7.5_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@react-spring/web/dist/react-spring_web.modern.mjs
var w=r(76035);// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindow.js
function x(e){if(e==null){return window}if(e.toString()!=="[object Window]"){var t=e.ownerDocument;return t?t.defaultView||window:window}return e};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
function k(e){var t=x(e).Element;return e instanceof t||e instanceof Element}function A(e){var t=x(e).HTMLElement;return e instanceof t||e instanceof HTMLElement}function Y(e){// IE 11 has no ShadowRoot
if(typeof ShadowRoot==="undefined"){return false}var t=x(e).ShadowRoot;return e instanceof t||e instanceof ShadowRoot};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/math.js
var I=Math.max;var T=Math.min;var D=Math.round;// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/userAgent.js
function M(){var e=navigator.userAgentData;if(e!=null&&e.brands&&Array.isArray(e.brands)){return e.brands.map(function(e){return e.brand+"/"+e.version}).join(" ")}return navigator.userAgent};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
function C(){return!/^((?!chrome|android).)*safari/i.test(M())};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
function O(e,t,r){if(t===void 0){t=false}if(r===void 0){r=false}var n=e.getBoundingClientRect();var i=1;var o=1;if(t&&A(e)){i=e.offsetWidth>0?D(n.width)/e.offsetWidth||1:1;o=e.offsetHeight>0?D(n.height)/e.offsetHeight||1:1}var a=k(e)?x(e):window,s=a.visualViewport;var l=!C()&&r;var c=(n.left+(l&&s?s.offsetLeft:0))/i;var d=(n.top+(l&&s?s.offsetTop:0))/o;var u=n.width/i;var f=n.height/o;return{width:u,height:f,top:d,right:c+u,bottom:d+f,left:c,x:c,y:d}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
function E(e){var t=x(e);var r=t.pageXOffset;var n=t.pageYOffset;return{scrollLeft:r,scrollTop:n}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
function H(e){return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
function S(e){if(e===x(e)||!A(e)){return E(e)}else{return H(e)}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
function F(e){return e?(e.nodeName||"").toLowerCase():null};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
function L(e){// $FlowFixMe[incompatible-return]: assume body is always available
return((k(e)?e.ownerDocument:e.document)||window.document).documentElement};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
function N(e){// If <html> has a CSS width greater than the viewport, then this will be
// incorrect for RTL.
// Popper 1 is broken in this case and never had a bug report so let's assume
// it's not an issue. I don't think anyone ever specifies width on <html>
// anyway.
// Browsers where the left scrollbar doesn't cause an issue report `0` for
// this (e.g. Edge 2019, IE11, Safari)
return O(L(e)).left+E(e).scrollLeft};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
function W(e){return x(e).getComputedStyle(e)};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
function P(e){// Firefox wants us to check `-x` and `-y` variations as well
var t=W(e),r=t.overflow,n=t.overflowX,i=t.overflowY;return/auto|scroll|overlay|hidden/.test(r+i+n)};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
function R(e){var t=e.getBoundingClientRect();var r=D(t.width)/e.offsetWidth||1;var n=D(t.height)/e.offsetHeight||1;return r!==1||n!==1}// Returns the composite rect of an element relative to its offsetParent.
// Composite means it takes into account transforms as well as layout.
function K(e,t,r){if(r===void 0){r=false}var n=A(t);var i=A(t)&&R(t);var o=L(t);var a=O(e,i,r);var s={scrollLeft:0,scrollTop:0};var l={x:0,y:0};if(n||!n&&!r){if(F(t)!=="body"||// https://github.com/popperjs/popper-core/issues/1078
P(o)){s=S(t)}if(A(t)){l=O(t,true);l.x+=t.clientLeft;l.y+=t.clientTop}else if(o){l.x=N(o)}}return{x:a.left+s.scrollLeft-l.x,y:a.top+s.scrollTop-l.y,width:a.width,height:a.height}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
// Returns the layout rect of an element relative to its offsetParent. Layout
// means it doesn't take into account transforms.
function j(e){var t=O(e);// Use the clientRect sizes if it's not been transformed.
// Fixes https://github.com/popperjs/popper-core/issues/1223
var r=e.offsetWidth;var n=e.offsetHeight;if(Math.abs(t.width-r)<=1){r=t.width}if(Math.abs(t.height-n)<=1){n=t.height}return{x:e.offsetLeft,y:e.offsetTop,width:r,height:n}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
function B(e){if(F(e)==="html"){return e}return(// $FlowFixMe[incompatible-return]
// $FlowFixMe[prop-missing]
e.assignedSlot||// step into the shadow DOM of the parent of a slotted node
e.parentNode||(Y(e)?e.host:null)||// ShadowRoot detected
// $FlowFixMe[incompatible-call]: HTMLElement is a Node
L(e)// fallback
)};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
function z(e){if(["html","body","#document"].indexOf(F(e))>=0){// $FlowFixMe[incompatible-return]: assume body is always available
return e.ownerDocument.body}if(A(e)&&P(e)){return e}return z(B(e))};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
/*
given a DOM element, return the list of all scroll parents, up the list of ancesors
until we get to the top window object. This list is what we attach scroll listeners
to, because if any of these parent elements scroll, we'll need to re-calculate the
reference element's position.
*/function V(e,t){var r;if(t===void 0){t=[]}var n=z(e);var i=n===((r=e.ownerDocument)==null?void 0:r.body);var o=x(n);var a=i?[o].concat(o.visualViewport||[],P(n)?n:[]):n;var s=t.concat(a);return i?s:s.concat(V(B(a)))};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
function U(e){return["table","td","th"].indexOf(F(e))>=0};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
function G(e){if(!A(e)||// https://github.com/popperjs/popper-core/issues/837
W(e).position==="fixed"){return null}return e.offsetParent}// `.offsetParent` reports `null` for fixed elements, while absolute elements
// return the containing block
function q(e){var t=/firefox/i.test(M());var r=/Trident/i.test(M());if(r&&A(e)){// In IE 9, 10 and 11 fixed elements containing block is always established by the viewport
var n=W(e);if(n.position==="fixed"){return null}}var i=B(e);if(Y(i)){i=i.host}while(A(i)&&["html","body"].indexOf(F(i))<0){var o=W(i);// This is non-exhaustive but covers the most common CSS properties that
// create a containing block.
// https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block#identifying_the_containing_block
if(o.transform!=="none"||o.perspective!=="none"||o.contain==="paint"||["transform","perspective"].indexOf(o.willChange)!==-1||t&&o.willChange==="filter"||t&&o.filter&&o.filter!=="none"){return i}else{i=i.parentNode}}return null}// Gets the closest ancestor positioned element. Handles some edge cases,
// such as table ancestors and cross browser bugs.
function Q(e){var t=x(e);var r=G(e);while(r&&U(r)&&W(r).position==="static"){r=G(r)}if(r&&(F(r)==="html"||F(r)==="body"&&W(r).position==="static")){return t}return r||q(e)||t};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/enums.js
var $="top";var Z="bottom";var X="right";var J="left";var ee="auto";var et=[$,Z,X,J];var er="start";var en="end";var ei="clippingParents";var eo="viewport";var ea="popper";var es="reference";var el=/*#__PURE__*/et.reduce(function(e,t){return e.concat([t+"-"+er,t+"-"+en])},[]);var ec=/*#__PURE__*/([].concat(et,[ee])).reduce(function(e,t){return e.concat([t,t+"-"+er,t+"-"+en])},[]);// modifiers that need to read the DOM
var ed="beforeRead";var eu="read";var ef="afterRead";// pure-logic modifiers
var ep="beforeMain";var ev="main";var eh="afterMain";// modifier with the purpose to write to the DOM (or write into a framework state)
var em="beforeWrite";var eg="write";var eb="afterWrite";var ey=[ed,eu,ef,ep,ev,eh,em,eg,eb];// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/orderModifiers.js
// source: https://stackoverflow.com/questions/49875255
function e_(e){var t=new Map;var r=new Set;var n=[];e.forEach(function(e){t.set(e.name,e)});// On visiting object, check for its dependencies and visit them recursively
function i(e){r.add(e.name);var o=[].concat(e.requires||[],e.requiresIfExists||[]);o.forEach(function(e){if(!r.has(e)){var n=t.get(e);if(n){i(n)}}});n.push(e)}e.forEach(function(e){if(!r.has(e.name)){// check for visited object
i(e)}});return n}function ew(e){// order based on dependencies
var t=e_(e);// order based on phase
return ey.reduce(function(e,r){return e.concat(t.filter(function(e){return e.phase===r}))},[])};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/debounce.js
function ex(e){var t;return function(){if(!t){t=new Promise(function(r){Promise.resolve().then(function(){t=undefined;r(e())})})}return t}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergeByName.js
function ek(e){var t=e.reduce(function(e,t){var r=e[t.name];e[t.name]=r?Object.assign({},r,t,{options:Object.assign({},r.options,t.options),data:Object.assign({},r.data,t.data)}):t;return e},{});// IE11 does not support Object.values
return Object.keys(t).map(function(e){return t[e]})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/createPopper.js
var eA={placement:"bottom",modifiers:[],strategy:"absolute"};function eY(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++){t[r]=arguments[r]}return!t.some(function(e){return!(e&&typeof e.getBoundingClientRect==="function")})}function eI(e){if(e===void 0){e={}}var t=e,r=t.defaultModifiers,n=r===void 0?[]:r,i=t.defaultOptions,o=i===void 0?eA:i;return function e(e,t,r){if(r===void 0){r=o}var i={placement:"bottom",orderedModifiers:[],options:Object.assign({},eA,o),modifiersData:{},elements:{reference:e,popper:t},attributes:{},styles:{}};var a=[];var s=false;var l={state:i,setOptions:function r(r){var a=typeof r==="function"?r(i.options):r;d();i.options=Object.assign({},o,i.options,a);i.scrollParents={reference:k(e)?V(e):e.contextElement?V(e.contextElement):[],popper:V(t)};// Orders the modifiers based on their dependencies and `phase`
// properties
var s=ew(ek([].concat(n,i.options.modifiers)));// Strip out disabled modifiers
i.orderedModifiers=s.filter(function(e){return e.enabled});c();return l.update()},// Sync update – it will always be executed, even if not necessary. This
// is useful for low frequency updates where sync behavior simplifies the
// logic.
// For high frequency updates (e.g. `resize` and `scroll` events), always
// prefer the async Popper#update method
forceUpdate:function e(){if(s){return}var e=i.elements,t=e.reference,r=e.popper;// Don't proceed if `reference` or `popper` are not valid elements
// anymore
if(!eY(t,r)){return}// Store the reference and popper rects to be read by modifiers
i.rects={reference:K(t,Q(r),i.options.strategy==="fixed"),popper:j(r)};// Modifiers have the ability to reset the current update cycle. The
// most common use case for this is the `flip` modifier changing the
// placement, which then needs to re-run all the modifiers, because the
// logic was previously ran for the previous placement and is therefore
// stale/incorrect
i.reset=false;i.placement=i.options.placement;// On each update cycle, the `modifiersData` property for each modifier
// is filled with the initial data specified by the modifier. This means
// it doesn't persist and is fresh on each update.
// To ensure persistent data, use `${name}#persistent`
i.orderedModifiers.forEach(function(e){return i.modifiersData[e.name]=Object.assign({},e.data)});for(var n=0;n<i.orderedModifiers.length;n++){if(i.reset===true){i.reset=false;n=-1;continue}var o=i.orderedModifiers[n],a=o.fn,c=o.options,d=c===void 0?{}:c,u=o.name;if(typeof a==="function"){i=a({state:i,options:d,name:u,instance:l})||i}}},// Async and optimistically optimized update – it will not be executed if
// not necessary (debounced to run at most once-per-tick)
update:ex(function(){return new Promise(function(e){l.forceUpdate();e(i)})}),destroy:function e(){d();s=true}};if(!eY(e,t)){return l}l.setOptions(r).then(function(e){if(!s&&r.onFirstUpdate){r.onFirstUpdate(e)}});// Modifiers have the ability to execute arbitrary code before the first
// update cycle runs. They will be executed in the same order as the update
// cycle. This is useful when a modifier adds some persistent data that
// other modifiers need to use, but the modifier is run after the dependent
// one.
function c(){i.orderedModifiers.forEach(function(e){var t=e.name,r=e.options,n=r===void 0?{}:r,o=e.effect;if(typeof o==="function"){var s=o({state:i,name:t,instance:l,options:n});var c=function e(){};a.push(s||c)}})}function d(){a.forEach(function(e){return e()});a=[]}return l}}var eT=/*#__PURE__*//* unused pure expression or super */null&&eI();// eslint-disable-next-line import/no-unused-modules
;// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/eventListeners.js
// eslint-disable-next-line import/no-unused-modules
var eD={passive:true};function eM(e){var t=e.state,r=e.instance,n=e.options;var i=n.scroll,o=i===void 0?true:i,a=n.resize,s=a===void 0?true:a;var l=x(t.elements.popper);var c=[].concat(t.scrollParents.reference,t.scrollParents.popper);if(o){c.forEach(function(e){e.addEventListener("scroll",r.update,eD)})}if(s){l.addEventListener("resize",r.update,eD)}return function(){if(o){c.forEach(function(e){e.removeEventListener("scroll",r.update,eD)})}if(s){l.removeEventListener("resize",r.update,eD)}}}// eslint-disable-next-line import/no-unused-modules
/* export default */const eC={name:"eventListeners",enabled:true,phase:"write",fn:function e(){},effect:eM,data:{}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getBasePlacement.js
function eO(e){return e.split("-")[0]};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getVariation.js
function eE(e){return e.split("-")[1]};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
function eH(e){return["top","bottom"].indexOf(e)>=0?"x":"y"};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeOffsets.js
function eS(e){var t=e.reference,r=e.element,n=e.placement;var i=n?eO(n):null;var o=n?eE(n):null;var a=t.x+t.width/2-r.width/2;var s=t.y+t.height/2-r.height/2;var l;switch(i){case $:l={x:a,y:t.y-r.height};break;case Z:l={x:a,y:t.y+t.height};break;case X:l={x:t.x+t.width,y:s};break;case J:l={x:t.x-r.width,y:s};break;default:l={x:t.x,y:t.y}}var c=i?eH(i):null;if(c!=null){var d=c==="y"?"height":"width";switch(o){case er:l[c]=l[c]-(t[d]/2-r[d]/2);break;case en:l[c]=l[c]+(t[d]/2-r[d]/2);break;default:}}return l};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
function eF(e){var t=e.state,r=e.name;// Offsets are the actual position the popper needs to have to be
// properly positioned near its reference element
// This is the most basic placement, and will be adjusted by
// the modifiers in the next step
t.modifiersData[r]=eS({reference:t.rects.reference,element:t.rects.popper,strategy:"absolute",placement:t.placement})}// eslint-disable-next-line import/no-unused-modules
/* export default */const eL={name:"popperOffsets",enabled:true,phase:"read",fn:eF,data:{}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/computeStyles.js
// eslint-disable-next-line import/no-unused-modules
var eN={top:"auto",right:"auto",bottom:"auto",left:"auto"};// Round the offsets to the nearest suitable subpixel based on the DPR.
// Zooming can change the DPR, but it seems to report a value that will
// cleanly divide the values into the appropriate subpixels.
function eW(e,t){var r=e.x,n=e.y;var i=t.devicePixelRatio||1;return{x:D(r*i)/i||0,y:D(n*i)/i||0}}function eP(e){var t;var r=e.popper,n=e.popperRect,i=e.placement,o=e.variation,a=e.offsets,s=e.position,l=e.gpuAcceleration,c=e.adaptive,d=e.roundOffsets,u=e.isFixed;var f=a.x,p=f===void 0?0:f,v=a.y,h=v===void 0?0:v;var m=typeof d==="function"?d({x:p,y:h}):{x:p,y:h};p=m.x;h=m.y;var g=a.hasOwnProperty("x");var b=a.hasOwnProperty("y");var y=J;var _=$;var w=window;if(c){var k=Q(r);var A="clientHeight";var Y="clientWidth";if(k===x(r)){k=L(r);if(W(k).position!=="static"&&s==="absolute"){A="scrollHeight";Y="scrollWidth"}}// $FlowFixMe[incompatible-cast]: force type refinement, we compare offsetParent with window above, but Flow doesn't detect it
k=k;if(i===$||(i===J||i===X)&&o===en){_=Z;var I=u&&k===w&&w.visualViewport?w.visualViewport.height:k[A];h-=I-n.height;h*=l?1:-1}if(i===J||(i===$||i===Z)&&o===en){y=X;var T=u&&k===w&&w.visualViewport?w.visualViewport.width:k[Y];p-=T-n.width;p*=l?1:-1}}var D=Object.assign({position:s},c&&eN);var M=d===true?eW({x:p,y:h},x(r)):{x:p,y:h};p=M.x;h=M.y;if(l){var C;return Object.assign({},D,(C={},C[_]=b?"0":"",C[y]=g?"0":"",C.transform=(w.devicePixelRatio||1)<=1?"translate("+p+"px, "+h+"px)":"translate3d("+p+"px, "+h+"px, 0)",C))}return Object.assign({},D,(t={},t[_]=b?h+"px":"",t[y]=g?p+"px":"",t.transform="",t))}function eR(e){var t=e.state,r=e.options;var n=r.gpuAcceleration,i=n===void 0?true:n,o=r.adaptive,a=o===void 0?true:o,s=r.roundOffsets,l=s===void 0?true:s;var c={placement:eO(t.placement),variation:eE(t.placement),popper:t.elements.popper,popperRect:t.rects.popper,gpuAcceleration:i,isFixed:t.options.strategy==="fixed"};if(t.modifiersData.popperOffsets!=null){t.styles.popper=Object.assign({},t.styles.popper,eP(Object.assign({},c,{offsets:t.modifiersData.popperOffsets,position:t.options.strategy,adaptive:a,roundOffsets:l})))}if(t.modifiersData.arrow!=null){t.styles.arrow=Object.assign({},t.styles.arrow,eP(Object.assign({},c,{offsets:t.modifiersData.arrow,position:"absolute",adaptive:false,roundOffsets:l})))}t.attributes.popper=Object.assign({},t.attributes.popper,{"data-popper-placement":t.placement})}// eslint-disable-next-line import/no-unused-modules
/* export default */const eK={name:"computeStyles",enabled:true,phase:"beforeWrite",fn:eR,data:{}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/applyStyles.js
// This modifier takes the styles prepared by the `computeStyles` modifier
// and applies them to the HTMLElements such as popper and arrow
function ej(e){var t=e.state;Object.keys(t.elements).forEach(function(e){var r=t.styles[e]||{};var n=t.attributes[e]||{};var i=t.elements[e];// arrow is optional + virtual elements
if(!A(i)||!F(i)){return}// Flow doesn't support to extend this property, but it's the most
// effective way to apply styles to an HTMLElement
// $FlowFixMe[cannot-write]
Object.assign(i.style,r);Object.keys(n).forEach(function(e){var t=n[e];if(t===false){i.removeAttribute(e)}else{i.setAttribute(e,t===true?"":t)}})})}function eB(e){var t=e.state;var r={popper:{position:t.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};Object.assign(t.elements.popper.style,r.popper);t.styles=r;if(t.elements.arrow){Object.assign(t.elements.arrow.style,r.arrow)}return function(){Object.keys(t.elements).forEach(function(e){var n=t.elements[e];var i=t.attributes[e]||{};var o=Object.keys(t.styles.hasOwnProperty(e)?t.styles[e]:r[e]);// Set all values to an empty string to unset them
var a=o.reduce(function(e,t){e[t]="";return e},{});// arrow is optional + virtual elements
if(!A(n)||!F(n)){return}Object.assign(n.style,a);Object.keys(i).forEach(function(e){n.removeAttribute(e)})})}}// eslint-disable-next-line import/no-unused-modules
/* export default */const ez={name:"applyStyles",enabled:true,phase:"write",fn:ej,effect:eB,requires:["computeStyles"]};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/offset.js
// eslint-disable-next-line import/no-unused-modules
function eV(e,t,r){var n=eO(e);var i=[J,$].indexOf(n)>=0?-1:1;var o=typeof r==="function"?r(Object.assign({},t,{placement:e})):r,a=o[0],s=o[1];a=a||0;s=(s||0)*i;return[J,X].indexOf(n)>=0?{x:s,y:a}:{x:a,y:s}}function eU(e){var t=e.state,r=e.options,n=e.name;var i=r.offset,o=i===void 0?[0,0]:i;var a=ec.reduce(function(e,r){e[r]=eV(r,t.rects,o);return e},{});var s=a[t.placement],l=s.x,c=s.y;if(t.modifiersData.popperOffsets!=null){t.modifiersData.popperOffsets.x+=l;t.modifiersData.popperOffsets.y+=c}t.modifiersData[n]=a}// eslint-disable-next-line import/no-unused-modules
/* export default */const eG={name:"offset",enabled:true,phase:"main",requires:["popperOffsets"],fn:eU};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
var eq={left:"right",right:"left",bottom:"top",top:"bottom"};function eQ(e){return e.replace(/left|right|bottom|top/g,function(e){return eq[e]})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
var e$={start:"end",end:"start"};function eZ(e){return e.replace(/start|end/g,function(e){return e$[e]})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
function eX(e,t){var r=x(e);var n=L(e);var i=r.visualViewport;var o=n.clientWidth;var a=n.clientHeight;var s=0;var l=0;if(i){o=i.width;a=i.height;var c=C();if(c||!c&&t==="fixed"){s=i.offsetLeft;l=i.offsetTop}}return{width:o,height:a,x:s+N(e),y:l}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
// Gets the entire size of the scrollable document area, even extending outside
// of the `<html>` and `<body>` rect bounds if horizontally scrollable
function eJ(e){var t;var r=L(e);var n=E(e);var i=(t=e.ownerDocument)==null?void 0:t.body;var o=I(r.scrollWidth,r.clientWidth,i?i.scrollWidth:0,i?i.clientWidth:0);var a=I(r.scrollHeight,r.clientHeight,i?i.scrollHeight:0,i?i.clientHeight:0);var s=-n.scrollLeft+N(e);var l=-n.scrollTop;if(W(i||r).direction==="rtl"){s+=I(r.clientWidth,i?i.clientWidth:0)-o}return{width:o,height:a,x:s,y:l}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/contains.js
function e0(e,t){var r=t.getRootNode&&t.getRootNode();// First, attempt with faster native method
if(e.contains(t)){return true}else if(r&&Y(r)){var n=t;do{if(n&&e.isSameNode(n)){return true}// $FlowFixMe[prop-missing]: need a better way to handle this...
n=n.parentNode||n.host}while(n)}// Give up, the result is false
return false};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/rectToClientRect.js
function e1(e){return Object.assign({},e,{left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
function e2(e,t){var r=O(e,false,t==="fixed");r.top=r.top+e.clientTop;r.left=r.left+e.clientLeft;r.bottom=r.top+e.clientHeight;r.right=r.left+e.clientWidth;r.width=e.clientWidth;r.height=e.clientHeight;r.x=r.left;r.y=r.top;return r}function e6(e,t,r){return t===eo?e1(eX(e,r)):k(t)?e2(t,r):e1(eJ(L(e)))}// A "clipping parent" is an overflowable container with the characteristic of
// clipping (or hiding) overflowing elements with a position different from
// `initial`
function e4(e){var t=V(B(e));var r=["absolute","fixed"].indexOf(W(e).position)>=0;var n=r&&A(e)?Q(e):e;if(!k(n)){return[]}// $FlowFixMe[incompatible-return]: https://github.com/facebook/flow/issues/1414
return t.filter(function(e){return k(e)&&e0(e,n)&&F(e)!=="body"})}// Gets the maximum area that the element is visible in due to any number of
// clipping parents
function e5(e,t,r,n){var i=t==="clippingParents"?e4(e):[].concat(t);var o=[].concat(i,[r]);var a=o[0];var s=o.reduce(function(t,r){var i=e6(e,r,n);t.top=I(i.top,t.top);t.right=T(i.right,t.right);t.bottom=T(i.bottom,t.bottom);t.left=I(i.left,t.left);return t},e6(e,a,n));s.width=s.right-s.left;s.height=s.bottom-s.top;s.x=s.left;s.y=s.top;return s};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
function e3(){return{top:0,right:0,bottom:0,left:0}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
function e8(e){return Object.assign({},e3(),e)};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/expandToHashMap.js
function e7(e,t){return t.reduce(function(t,r){t[r]=e;return t},{})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/detectOverflow.js
// eslint-disable-next-line import/no-unused-modules
function e9(e,t){if(t===void 0){t={}}var r=t,n=r.placement,i=n===void 0?e.placement:n,o=r.strategy,a=o===void 0?e.strategy:o,s=r.boundary,l=s===void 0?ei:s,c=r.rootBoundary,d=c===void 0?eo:c,u=r.elementContext,f=u===void 0?ea:u,p=r.altBoundary,v=p===void 0?false:p,h=r.padding,m=h===void 0?0:h;var g=e8(typeof m!=="number"?m:e7(m,et));var b=f===ea?es:ea;var y=e.rects.popper;var _=e.elements[v?b:f];var w=e5(k(_)?_:_.contextElement||L(e.elements.popper),l,d,a);var x=O(e.elements.reference);var A=eS({reference:x,element:y,strategy:"absolute",placement:i});var Y=e1(Object.assign({},y,A));var I=f===ea?Y:x;// positive = overflowing the clipping rect
// 0 or negative = within the clipping rect
var T={top:w.top-I.top+g.top,bottom:I.bottom-w.bottom+g.bottom,left:w.left-I.left+g.left,right:I.right-w.right+g.right};var D=e.modifiersData.offset;// Offsets can be applied only to the popper element
if(f===ea&&D){var M=D[i];Object.keys(T).forEach(function(e){var t=[X,Z].indexOf(e)>=0?1:-1;var r=[$,Z].indexOf(e)>=0?"y":"x";T[e]+=M[r]*t})}return T};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
function te(e,t){if(t===void 0){t={}}var r=t,n=r.placement,i=r.boundary,o=r.rootBoundary,a=r.padding,s=r.flipVariations,l=r.allowedAutoPlacements,c=l===void 0?ec:l;var d=eE(n);var u=d?s?el:el.filter(function(e){return eE(e)===d}):et;var f=u.filter(function(e){return c.indexOf(e)>=0});if(f.length===0){f=u}// $FlowFixMe[incompatible-type]: Flow seems to have problems with two array unions...
var p=f.reduce(function(t,r){t[r]=e9(e,{placement:r,boundary:i,rootBoundary:o,padding:a})[eO(r)];return t},{});return Object.keys(p).sort(function(e,t){return p[e]-p[t]})};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/flip.js
// eslint-disable-next-line import/no-unused-modules
function tt(e){if(eO(e)===ee){return[]}var t=eQ(e);return[eZ(e),t,eZ(t)]}function tr(e){var t=e.state,r=e.options,n=e.name;if(t.modifiersData[n]._skip){return}var i=r.mainAxis,o=i===void 0?true:i,a=r.altAxis,s=a===void 0?true:a,l=r.fallbackPlacements,c=r.padding,d=r.boundary,u=r.rootBoundary,f=r.altBoundary,p=r.flipVariations,v=p===void 0?true:p,h=r.allowedAutoPlacements;var m=t.options.placement;var g=eO(m);var b=g===m;var y=l||(b||!v?[eQ(m)]:tt(m));var _=[m].concat(y).reduce(function(e,r){return e.concat(eO(r)===ee?te(t,{placement:r,boundary:d,rootBoundary:u,padding:c,flipVariations:v,allowedAutoPlacements:h}):r)},[]);var w=t.rects.reference;var x=t.rects.popper;var k=new Map;var A=true;var Y=_[0];for(var I=0;I<_.length;I++){var T=_[I];var D=eO(T);var M=eE(T)===er;var C=[$,Z].indexOf(D)>=0;var O=C?"width":"height";var E=e9(t,{placement:T,boundary:d,rootBoundary:u,altBoundary:f,padding:c});var H=C?M?X:J:M?Z:$;if(w[O]>x[O]){H=eQ(H)}var S=eQ(H);var F=[];if(o){F.push(E[D]<=0)}if(s){F.push(E[H]<=0,E[S]<=0)}if(F.every(function(e){return e})){Y=T;A=false;break}k.set(T,F)}if(A){// `2` may be desired in some cases – research later
var L=v?3:1;var N=function e(e){var t=_.find(function(t){var r=k.get(t);if(r){return r.slice(0,e).every(function(e){return e})}});if(t){Y=t;return"break"}};for(var W=L;W>0;W--){var P=N(W);if(P==="break")break}}if(t.placement!==Y){t.modifiersData[n]._skip=true;t.placement=Y;t.reset=true}}// eslint-disable-next-line import/no-unused-modules
/* export default */const tn={name:"flip",enabled:true,phase:"main",fn:tr,requiresIfExists:["offset"],data:{_skip:false}};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getAltAxis.js
function ti(e){return e==="x"?"y":"x"};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/within.js
function to(e,t,r){return I(e,T(t,r))}function ta(e,t,r){var n=to(e,t,r);return n>r?r:n};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
function ts(e){var t=e.state,r=e.options,n=e.name;var i=r.mainAxis,o=i===void 0?true:i,a=r.altAxis,s=a===void 0?false:a,l=r.boundary,c=r.rootBoundary,d=r.altBoundary,u=r.padding,f=r.tether,p=f===void 0?true:f,v=r.tetherOffset,h=v===void 0?0:v;var m=e9(t,{boundary:l,rootBoundary:c,padding:u,altBoundary:d});var g=eO(t.placement);var b=eE(t.placement);var y=!b;var _=eH(g);var w=ti(_);var x=t.modifiersData.popperOffsets;var k=t.rects.reference;var A=t.rects.popper;var Y=typeof h==="function"?h(Object.assign({},t.rects,{placement:t.placement})):h;var D=typeof Y==="number"?{mainAxis:Y,altAxis:Y}:Object.assign({mainAxis:0,altAxis:0},Y);var M=t.modifiersData.offset?t.modifiersData.offset[t.placement]:null;var C={x:0,y:0};if(!x){return}if(o){var O;var E=_==="y"?$:J;var H=_==="y"?Z:X;var S=_==="y"?"height":"width";var F=x[_];var L=F+m[E];var N=F-m[H];var W=p?-A[S]/2:0;var P=b===er?k[S]:A[S];var R=b===er?-A[S]:-k[S];// We need to include the arrow in the calculation so the arrow doesn't go
// outside the reference bounds
var K=t.elements.arrow;var B=p&&K?j(K):{width:0,height:0};var z=t.modifiersData["arrow#persistent"]?t.modifiersData["arrow#persistent"].padding:e3();var V=z[E];var U=z[H];// If the reference length is smaller than the arrow length, we don't want
// to include its full size in the calculation. If the reference is small
// and near the edge of a boundary, the popper can overflow even if the
// reference is not overflowing as well (e.g. virtual elements with no
// width or height)
var G=to(0,k[S],B[S]);var q=y?k[S]/2-W-G-V-D.mainAxis:P-G-V-D.mainAxis;var ee=y?-k[S]/2+W+G+U+D.mainAxis:R+G+U+D.mainAxis;var et=t.elements.arrow&&Q(t.elements.arrow);var en=et?_==="y"?et.clientTop||0:et.clientLeft||0:0;var ei=(O=M==null?void 0:M[_])!=null?O:0;var eo=F+q-ei-en;var ea=F+ee-ei;var es=to(p?T(L,eo):L,F,p?I(N,ea):N);x[_]=es;C[_]=es-F}if(s){var el;var ec=_==="x"?$:J;var ed=_==="x"?Z:X;var eu=x[w];var ef=w==="y"?"height":"width";var ep=eu+m[ec];var ev=eu-m[ed];var eh=[$,J].indexOf(g)!==-1;var em=(el=M==null?void 0:M[w])!=null?el:0;var eg=eh?ep:eu-k[ef]-A[ef]-em+D.altAxis;var eb=eh?eu+k[ef]+A[ef]-em-D.altAxis:ev;var ey=p&&eh?ta(eg,eu,eb):to(p?eg:ep,eu,p?eb:ev);x[w]=ey;C[w]=ey-eu}t.modifiersData[n]=C}// eslint-disable-next-line import/no-unused-modules
/* export default */const tl={name:"preventOverflow",enabled:true,phase:"main",fn:ts,requiresIfExists:["offset"]};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/arrow.js
// eslint-disable-next-line import/no-unused-modules
var tc=function e(e,t){e=typeof e==="function"?e(Object.assign({},t.rects,{placement:t.placement})):e;return e8(typeof e!=="number"?e:e7(e,et))};function td(e){var t;var r=e.state,n=e.name,i=e.options;var o=r.elements.arrow;var a=r.modifiersData.popperOffsets;var s=eO(r.placement);var l=eH(s);var c=[J,X].indexOf(s)>=0;var d=c?"height":"width";if(!o||!a){return}var u=tc(i.padding,r);var f=j(o);var p=l==="y"?$:J;var v=l==="y"?Z:X;var h=r.rects.reference[d]+r.rects.reference[l]-a[l]-r.rects.popper[d];var m=a[l]-r.rects.reference[l];var g=Q(o);var b=g?l==="y"?g.clientHeight||0:g.clientWidth||0:0;var y=h/2-m/2;// Make sure the arrow doesn't overflow the popper if the center point is
// outside of the popper bounds
var _=u[p];var w=b-f[d]-u[v];var x=b/2-f[d]/2+y;var k=to(_,x,w);// Prevents breaking syntax highlighting...
var A=l;r.modifiersData[n]=(t={},t[A]=k,t.centerOffset=k-x,t)}function tu(e){var t=e.state,r=e.options;var n=r.element,i=n===void 0?"[data-popper-arrow]":n;if(i==null){return}// CSS selector
if(typeof i==="string"){i=t.elements.popper.querySelector(i);if(!i){return}}if(!e0(t.elements.popper,i)){return}t.elements.arrow=i}// eslint-disable-next-line import/no-unused-modules
/* export default */const tf={name:"arrow",enabled:true,phase:"main",fn:td,effect:tu,requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/hide.js
function tp(e,t,r){if(r===void 0){r={x:0,y:0}}return{top:e.top-t.height-r.y,right:e.right-t.width+r.x,bottom:e.bottom-t.height+r.y,left:e.left-t.width-r.x}}function tv(e){return[$,X,Z,J].some(function(t){return e[t]>=0})}function th(e){var t=e.state,r=e.name;var n=t.rects.reference;var i=t.rects.popper;var o=t.modifiersData.preventOverflow;var a=e9(t,{elementContext:"reference"});var s=e9(t,{altBoundary:true});var l=tp(a,n);var c=tp(s,i,o);var d=tv(l);var u=tv(c);t.modifiersData[r]={referenceClippingOffsets:l,popperEscapeOffsets:c,isReferenceHidden:d,hasPopperEscaped:u};t.attributes.popper=Object.assign({},t.attributes.popper,{"data-popper-reference-hidden":d,"data-popper-escaped":u})}// eslint-disable-next-line import/no-unused-modules
/* export default */const tm={name:"hide",enabled:true,phase:"main",requiresIfExists:["preventOverflow"],fn:th};// CONCATENATED MODULE: ./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js
var tg=[eC,eL,eK,ez,eG,tn,tl,tf,tm];var tb=/*#__PURE__*/eI({defaultModifiers:tg});// eslint-disable-next-line import/no-unused-modules
// eslint-disable-next-line import/no-unused-modules
// eslint-disable-next-line import/no-unused-modules
;// CONCATENATED MODULE: ./node_modules/.pnpm/tippy.js@6.3.7/node_modules/tippy.js/headless/dist/tippy-headless.esm.js
/**!
* tippy.js v6.3.7
* (c) 2017-2021 atomiks
* MIT License
*/var ty='<svg width="16" height="6" xmlns="http://www.w3.org/2000/svg"><path d="M0 6s1.796-.013 4.67-3.615C5.851.9 6.93.006 8 0c1.07-.006 2.148.887 3.343 2.385C14.233 6.005 16 6 16 6H0z"></svg>';var t_="tippy-content";var tw="tippy-backdrop";var tx="tippy-arrow";var tk="tippy-svg-arrow";var tA={passive:true,capture:true};var tY=function e(){return document.body};function tI(e,t){return({}).hasOwnProperty.call(e,t)}function tT(e,t,r){if(Array.isArray(e)){var n=e[t];return n==null?Array.isArray(r)?r[t]:r:n}return e}function tD(e,t){var r=({}).toString.call(e);return r.indexOf("[object")===0&&r.indexOf(t+"]")>-1}function tM(e,t){return typeof e==="function"?e.apply(void 0,t):e}function tC(e,t){// Avoid wrapping in `setTimeout` if ms is 0 anyway
if(t===0){return e}var r;return function(n){clearTimeout(r);r=setTimeout(function(){e(n)},t)}}function tO(e,t){var r=Object.assign({},e);t.forEach(function(e){delete r[e]});return r}function tE(e){return e.split(/\s+/).filter(Boolean)}function tH(e){return[].concat(e)}function tS(e,t){if(e.indexOf(t)===-1){e.push(t)}}function tF(e){return e.filter(function(t,r){return e.indexOf(t)===r})}function tL(e){return e.split("-")[0]}function tN(e){return[].slice.call(e)}function tW(e){return Object.keys(e).reduce(function(t,r){if(e[r]!==undefined){t[r]=e[r]}return t},{})}function tP(){return document.createElement("div")}function tR(e){return["Element","Fragment"].some(function(t){return tD(e,t)})}function tK(e){return tD(e,"NodeList")}function tj(e){return tD(e,"MouseEvent")}function tB(e){return!!(e&&e._tippy&&e._tippy.reference===e)}function tz(e){if(tR(e)){return[e]}if(tK(e)){return tN(e)}if(Array.isArray(e)){return e}return tN(document.querySelectorAll(e))}function tV(e,t){e.forEach(function(e){if(e){e.style.transitionDuration=t+"ms"}})}function tU(e,t){e.forEach(function(e){if(e){e.setAttribute("data-state",t)}})}function tG(e){var t;var r=tH(e),n=r[0];// Elements created via a <template> have an ownerDocument with no reference to the body
return n!=null&&(t=n.ownerDocument)!=null&&t.body?n.ownerDocument:document}function tq(e,t){var r=t.clientX,n=t.clientY;return e.every(function(e){var t=e.popperRect,i=e.popperState,o=e.props;var a=o.interactiveBorder;var s=tL(i.placement);var l=i.modifiersData.offset;if(!l){return true}var c=s==="bottom"?l.top.y:0;var d=s==="top"?l.bottom.y:0;var u=s==="right"?l.left.x:0;var f=s==="left"?l.right.x:0;var p=t.top-n+c>a;var v=n-t.bottom-d>a;var h=t.left-r+u>a;var m=r-t.right-f>a;return p||v||h||m})}function tQ(e,t,r){var n=t+"EventListener";// some browsers apparently support `transition` (unprefixed) but only fire
// `webkitTransitionEnd`...
["transitionend","webkitTransitionEnd"].forEach(function(t){e[n](t,r)})}/**
 * Compared to xxx.contains, this function works for dom structures with shadow
 * dom
 */function t$(e,t){var r=t;while(r){var n;if(e.contains(r)){return true}r=r.getRootNode==null?void 0:(n=r.getRootNode())==null?void 0:n.host}return false}var tZ={isTouch:false};var tX=0;/**
 * When a `touchstart` event is fired, it's assumed the user is using touch
 * input. We'll bind a `mousemove` event listener to listen for mouse input in
 * the future. This way, the `isTouch` property is fully dynamic and will handle
 * hybrid devices that use a mix of touch + mouse input.
 */function tJ(){if(tZ.isTouch){return}tZ.isTouch=true;if(window.performance){document.addEventListener("mousemove",t0)}}/**
 * When two `mousemove` event are fired consecutively within 20ms, it's assumed
 * the user is using mouse input again. `mousemove` can fire on touch devices as
 * well, but very rarely that quickly.
 */function t0(){var e=performance.now();if(e-tX<20){tZ.isTouch=false;document.removeEventListener("mousemove",t0)}tX=e}/**
 * When an element is in focus and has a tippy, leaving the tab/window and
 * returning causes it to show again. For mouse users this is unexpected, but
 * for keyboard use it makes sense.
 * TODO: find a better technique to solve this problem
 */function t1(){var e=document.activeElement;if(tB(e)){var t=e._tippy;if(e.blur&&!t.state.isVisible){e.blur()}}}function t2(){document.addEventListener("touchstart",tJ,tA);window.addEventListener("blur",t1)}var t6=typeof window!=="undefined"&&typeof document!=="undefined";var t4=t6?!!window.msCrypto:false;function t5(e){var t=e==="destroy"?"n already-":" ";return[e+"() was called on a"+t+"destroyed instance. This is a no-op but","indicates a potential memory leak."].join(" ")}function t3(e){var t=/[ \t]{2,}/g;var r=/^[ \t]*/gm;return e.replace(t," ").replace(r,"").trim()}function t8(e){return t3("\n  %ctippy.js\n\n  %c"+t3(e)+"\n\n  %c👷‍ This is a development-only message. It will be removed in production.\n  ")}function t7(e){return[t8(e),"color: #00C584; font-size: 1.3em; font-weight: bold;","line-height: 1.5","color: #a6a095;"]}// Assume warnings and errors never have the same message
var t9;if(false){}function re(){t9=new Set}function rt(e,t){if(e&&!t9.has(t)){var r;t9.add(t);(r=console).warn.apply(r,t7(t))}}function rr(e,t){if(e&&!t9.has(t)){var r;t9.add(t);(r=console).error.apply(r,t7(t))}}function rn(e){var t=!e;var r=Object.prototype.toString.call(e)==="[object Object]"&&!e.addEventListener;rr(t,["tippy() was passed","`"+String(e)+"`","as its targets (first) argument. Valid types are: String, Element,","Element[], or NodeList."].join(" "));rr(r,["tippy() was passed a plain object which is not supported as an argument","for virtual positioning. Use props.getReferenceClientRect instead."].join(" "))}var ri={animateFill:false,followCursor:false,inlinePositioning:false,sticky:false};var ro={allowHTML:false,animation:"fade",arrow:true,content:"",inertia:false,maxWidth:350,role:"tooltip",theme:"",zIndex:9999};var ra=Object.assign({appendTo:tY,aria:{content:"auto",expanded:"auto"},delay:0,duration:[300,250],getReferenceClientRect:null,hideOnClick:true,ignoreAttributes:false,interactive:false,interactiveBorder:2,interactiveDebounce:0,moveTransition:"",offset:[0,10],onAfterUpdate:function e(){},onBeforeUpdate:function e(){},onCreate:function e(){},onDestroy:function e(){},onHidden:function e(){},onHide:function e(){},onMount:function e(){},onShow:function e(){},onShown:function e(){},onTrigger:function e(){},onUntrigger:function e(){},onClickOutside:function e(){},placement:"top",plugins:[],popperOptions:{},render:null,showOnCreate:false,touch:true,trigger:"mouseenter focus",triggerTarget:null},ri,ro);var rs=Object.keys(ra);var rl=function e(e){/* istanbul ignore else */if(false){}var t=Object.keys(e);t.forEach(function(t){ra[t]=e[t]})};function rc(e){var t=e.plugins||[];var r=t.reduce(function(t,r){var n=r.name,i=r.defaultValue;if(n){var o;t[n]=e[n]!==undefined?e[n]:(o=ra[n])!=null?o:i}return t},{});return Object.assign({},e,r)}function rd(e,t){var r=t?Object.keys(rc(Object.assign({},ra,{plugins:t}))):rs;var n=r.reduce(function(t,r){var n=(e.getAttribute("data-tippy-"+r)||"").trim();if(!n){return t}if(r==="content"){t[r]=n}else{try{t[r]=JSON.parse(n)}catch(e){t[r]=n}}return t},{});return n}function ru(e,t){var r=Object.assign({},t,{content:tM(t.content,[e])},t.ignoreAttributes?{}:rd(e,t.plugins));r.aria=Object.assign({},ra.aria,r.aria);r.aria={expanded:r.aria.expanded==="auto"?t.interactive:r.aria.expanded,content:r.aria.content==="auto"?t.interactive?null:"describedby":r.aria.content};return r}function rf(e,t){if(e===void 0){e={}}if(t===void 0){t=[]}var r=Object.keys(e);r.forEach(function(e){var r=tO(ra,Object.keys(ri));var n=!tI(r,e);// Check if the prop exists in `plugins`
if(n){n=t.filter(function(t){return t.name===e}).length===0}rt(n,["`"+e+"`","is not a valid prop. You may have spelled it incorrectly, or if it's","a plugin, forgot to pass it in an array as props.plugins.","\n\n","All props: https://atomiks.github.io/tippyjs/v6/all-props/\n","Plugins: https://atomiks.github.io/tippyjs/v6/plugins/"].join(" "))})}function rp(e){var t=e.firstElementChild;var r=tN(t.children);return{box:t,content:r.find(function(e){return e.classList.contains(t_)}),arrow:r.find(function(e){return e.classList.contains(tx)||e.classList.contains(tk)}),backdrop:r.find(function(e){return e.classList.contains(tw)})}}var rv=1;var rh=[];// Used by `hideAll()`
var rm=[];function rg(e,t){var r=ru(e,Object.assign({},ra,rc(tW(t))));// ===========================================================================
// 🔒 Private members
// ===========================================================================
var n;var i;var o;var a=false;var s=false;var l=false;var c=false;var d;var u;var f;var p=[];var v=tC($,r.interactiveDebounce);var h;// ===========================================================================
// 🔑 Public members
// ===========================================================================
var m=rv++;var g=null;var b=tF(r.plugins);var y={// Is the instance currently enabled?
isEnabled:true,// Is the tippy currently showing and not transitioning out?
isVisible:false,// Has the instance been destroyed?
isDestroyed:false,// Is the tippy currently mounted to the DOM?
isMounted:false,// Has the tippy finished transitioning in?
isShown:false};var _={// properties
id:m,reference:e,popper:tP(),popperInstance:g,props:r,state:y,plugins:b,// methods
clearDelayTimeouts:el,setProps:ec,setContent:ed,show:eu,hide:ef,hideWithInteractivity:ep,enable:ea,disable:es,unmount:ev,destroy:eh};// TODO: Investigate why this early return causes a TDZ error in the tests —
// it doesn't seem to happen in the browser
/* istanbul ignore if */if(!r.render){if(false){}return _}// ===========================================================================
// Initial mutations
// ===========================================================================
var w=r.render(_),x=w.popper,k=w.onUpdate;x.setAttribute("data-tippy-root","");x.id="tippy-"+_.id;_.popper=x;e._tippy=_;x._tippy=_;var A=b.map(function(e){return e.fn(_)});var Y=e.hasAttribute("aria-expanded");G();L();H();S("onCreate",[_]);if(r.showOnCreate){ei()}// Prevent a tippy with a delay from hiding if the cursor left then returned
// before it started hiding
x.addEventListener("mouseenter",function(){if(_.props.interactive&&_.state.isVisible){_.clearDelayTimeouts()}});x.addEventListener("mouseleave",function(){if(_.props.interactive&&_.props.trigger.indexOf("mouseenter")>=0){C().addEventListener("mousemove",v)}});return _;// ===========================================================================
// 🔒 Private methods
// ===========================================================================
function I(){var e=_.props.touch;return Array.isArray(e)?e:[e,0]}function T(){return I()[0]==="hold"}function D(){var e;// @ts-ignore
return!!((e=_.props.render)!=null&&e.$$tippy)}function M(){return h||e}function C(){var e=M().parentNode;return e?tG(e):document}function O(){return rp(x)}function E(e){// For touch or keyboard input, force `0` delay for UX reasons
// Also if the instance is mounted but not visible (transitioning out),
// ignore delay
if(_.state.isMounted&&!_.state.isVisible||tZ.isTouch||d&&d.type==="focus"){return 0}return tT(_.props.delay,e?0:1,ra.delay)}function H(e){if(e===void 0){e=false}x.style.pointerEvents=_.props.interactive&&!e?"":"none";x.style.zIndex=""+_.props.zIndex}function S(e,t,r){if(r===void 0){r=true}A.forEach(function(r){if(r[e]){r[e].apply(r,t)}});if(r){var n;(n=_.props)[e].apply(n,t)}}function F(){var t=_.props.aria;if(!t.content){return}var r="aria-"+t.content;var n=x.id;var i=tH(_.props.triggerTarget||e);i.forEach(function(e){var t=e.getAttribute(r);if(_.state.isVisible){e.setAttribute(r,t?t+" "+n:n)}else{var i=t&&t.replace(n,"").trim();if(i){e.setAttribute(r,i)}else{e.removeAttribute(r)}}})}function L(){if(Y||!_.props.aria.expanded){return}var t=tH(_.props.triggerTarget||e);t.forEach(function(e){if(_.props.interactive){e.setAttribute("aria-expanded",_.state.isVisible&&e===M()?"true":"false")}else{e.removeAttribute("aria-expanded")}})}function N(){C().removeEventListener("mousemove",v);rh=rh.filter(function(e){return e!==v})}function W(t){// Moved finger to scroll instead of an intentional tap outside
if(tZ.isTouch){if(l||t.type==="mousedown"){return}}var r=t.composedPath&&t.composedPath()[0]||t.target;// Clicked on interactive popper
if(_.props.interactive&&t$(x,r)){return}// Clicked on the event listeners target
if(tH(_.props.triggerTarget||e).some(function(e){return t$(e,r)})){if(tZ.isTouch){return}if(_.state.isVisible&&_.props.trigger.indexOf("click")>=0){return}}else{S("onClickOutside",[_,t])}if(_.props.hideOnClick===true){_.clearDelayTimeouts();_.hide();// `mousedown` event is fired right before `focus` if pressing the
// currentTarget. This lets a tippy with `focus` trigger know that it
// should not show
s=true;setTimeout(function(){s=false});// The listener gets added in `scheduleShow()`, but this may be hiding it
// before it shows, and hide()'s early bail-out behavior can prevent it
// from being cleaned up
if(!_.state.isMounted){j()}}}function P(){l=true}function R(){l=false}function K(){var e=C();e.addEventListener("mousedown",W,true);e.addEventListener("touchend",W,tA);e.addEventListener("touchstart",R,tA);e.addEventListener("touchmove",P,tA)}function j(){var e=C();e.removeEventListener("mousedown",W,true);e.removeEventListener("touchend",W,tA);e.removeEventListener("touchstart",R,tA);e.removeEventListener("touchmove",P,tA)}function B(e,t){V(e,function(){if(!_.state.isVisible&&x.parentNode&&x.parentNode.contains(x)){t()}})}function z(e,t){V(e,t)}function V(e,t){var r=O().box;function n(e){if(e.target===r){tQ(r,"remove",n);t()}}// Make callback synchronous if duration is 0
// `transitionend` won't fire otherwise
if(e===0){return t()}tQ(r,"remove",u);tQ(r,"add",n);u=n}function U(t,r,n){if(n===void 0){n=false}var i=tH(_.props.triggerTarget||e);i.forEach(function(e){e.addEventListener(t,r,n);p.push({node:e,eventType:t,handler:r,options:n})})}function G(){if(T()){U("touchstart",Q,{passive:true});U("touchend",Z,{passive:true})}tE(_.props.trigger).forEach(function(e){if(e==="manual"){return}U(e,Q);switch(e){case"mouseenter":U("mouseleave",Z);break;case"focus":U(t4?"focusout":"blur",X);break;case"focusin":U("focusout",X);break}})}function q(){p.forEach(function(e){var t=e.node,r=e.eventType,n=e.handler,i=e.options;t.removeEventListener(r,n,i)});p=[]}function Q(e){var t;var r=false;if(!_.state.isEnabled||J(e)||s){return}var n=((t=d)==null?void 0:t.type)==="focus";d=e;h=e.currentTarget;L();if(!_.state.isVisible&&tj(e)){// If scrolling, `mouseenter` events can be fired if the cursor lands
// over a new target, but `mousemove` events don't get fired. This
// causes interactive tooltips to get stuck open until the cursor is
// moved
rh.forEach(function(t){return t(e)})}// Toggle show/hide when clicking click-triggered tooltips
if(e.type==="click"&&(_.props.trigger.indexOf("mouseenter")<0||a)&&_.props.hideOnClick!==false&&_.state.isVisible){r=true}else{ei(e)}if(e.type==="click"){a=!r}if(r&&!n){eo(e)}}function $(e){var t=e.target;var n=M().contains(t)||x.contains(t);if(e.type==="mousemove"&&n){return}var i=en().concat(x).map(function(e){var t;var n=e._tippy;var i=(t=n.popperInstance)==null?void 0:t.state;if(i){return{popperRect:e.getBoundingClientRect(),popperState:i,props:r}}return null}).filter(Boolean);if(tq(i,e)){N();eo(e)}}function Z(e){var t=J(e)||_.props.trigger.indexOf("click")>=0&&a;if(t){return}if(_.props.interactive){_.hideWithInteractivity(e);return}eo(e)}function X(e){if(_.props.trigger.indexOf("focusin")<0&&e.target!==M()){return}// If focus was moved to within the popper
if(_.props.interactive&&e.relatedTarget&&x.contains(e.relatedTarget)){return}eo(e)}function J(e){return tZ.isTouch?T()!==e.type.indexOf("touch")>=0:false}function ee(){et();var t=_.props,r=t.popperOptions,n=t.placement,i=t.offset,o=t.getReferenceClientRect,a=t.moveTransition;var s=D()?rp(x).arrow:null;var l=o?{getBoundingClientRect:o,contextElement:o.contextElement||M()}:e;var c={name:"$$tippy",enabled:true,phase:"beforeWrite",requires:["computeStyles"],fn:function e(e){var t=e.state;if(D()){var r=O(),n=r.box;["placement","reference-hidden","escaped"].forEach(function(e){if(e==="placement"){n.setAttribute("data-placement",t.placement)}else{if(t.attributes.popper["data-popper-"+e]){n.setAttribute("data-"+e,"")}else{n.removeAttribute("data-"+e)}}});t.attributes.popper={}}}};var d=[{name:"offset",options:{offset:i}},{name:"preventOverflow",options:{padding:{top:2,bottom:2,left:5,right:5}}},{name:"flip",options:{padding:5}},{name:"computeStyles",options:{adaptive:!a}},c];if(D()&&s){d.push({name:"arrow",options:{element:s,padding:3}})}d.push.apply(d,(r==null?void 0:r.modifiers)||[]);_.popperInstance=tb(l,x,Object.assign({},r,{placement:n,onFirstUpdate:f,modifiers:d}))}function et(){if(_.popperInstance){_.popperInstance.destroy();_.popperInstance=null}}function er(){var e=_.props.appendTo;var t;// By default, we'll append the popper to the triggerTargets's parentNode so
// it's directly after the reference element so the elements inside the
// tippy can be tabbed to
// If there are clipping issues, the user can specify a different appendTo
// and ensure focus management is handled correctly manually
var r=M();if(_.props.interactive&&e===tY||e==="parent"){t=r.parentNode}else{t=tM(e,[r])}// The popper element needs to exist on the DOM before its position can be
// updated as Popper needs to read its dimensions
if(!t.contains(x)){t.appendChild(x)}_.state.isMounted=true;ee();/* istanbul ignore else */if(false){}}function en(){return tN(x.querySelectorAll("[data-tippy-root]"))}function ei(e){_.clearDelayTimeouts();if(e){S("onTrigger",[_,e])}K();var t=E(true);var r=I(),i=r[0],o=r[1];if(tZ.isTouch&&i==="hold"&&o){t=o}if(t){n=setTimeout(function(){_.show()},t)}else{_.show()}}function eo(e){_.clearDelayTimeouts();S("onUntrigger",[_,e]);if(!_.state.isVisible){j();return}// For interactive tippies, scheduleHide is added to a document.body handler
// from onMouseLeave so must intercept scheduled hides from mousemove/leave
// events when trigger contains mouseenter and click, and the tip is
// currently shown as a result of a click.
if(_.props.trigger.indexOf("mouseenter")>=0&&_.props.trigger.indexOf("click")>=0&&["mouseleave","mousemove"].indexOf(e.type)>=0&&a){return}var t=E(false);if(t){i=setTimeout(function(){if(_.state.isVisible){_.hide()}},t)}else{// Fixes a `transitionend` problem when it fires 1 frame too
// late sometimes, we don't want hide() to be called.
o=requestAnimationFrame(function(){_.hide()})}}// ===========================================================================
// 🔑 Public methods
// ===========================================================================
function ea(){_.state.isEnabled=true}function es(){// Disabling the instance should also hide it
// https://github.com/atomiks/tippy.js-react/issues/106
_.hide();_.state.isEnabled=false}function el(){clearTimeout(n);clearTimeout(i);cancelAnimationFrame(o)}function ec(t){/* istanbul ignore else */if(false){}if(_.state.isDestroyed){return}S("onBeforeUpdate",[_,t]);q();var r=_.props;var n=ru(e,Object.assign({},r,tW(t),{ignoreAttributes:true}));_.props=n;G();if(r.interactiveDebounce!==n.interactiveDebounce){N();v=tC($,n.interactiveDebounce)}// Ensure stale aria-expanded attributes are removed
if(r.triggerTarget&&!n.triggerTarget){tH(r.triggerTarget).forEach(function(e){e.removeAttribute("aria-expanded")})}else if(n.triggerTarget){e.removeAttribute("aria-expanded")}L();H();if(k){k(r,n)}if(_.popperInstance){ee();// Fixes an issue with nested tippies if they are all getting re-rendered,
// and the nested ones get re-rendered first.
// https://github.com/atomiks/tippyjs-react/issues/177
// TODO: find a cleaner / more efficient solution(!)
en().forEach(function(e){// React (and other UI libs likely) requires a rAF wrapper as it flushes
// its work in one
requestAnimationFrame(e._tippy.popperInstance.forceUpdate)})}S("onAfterUpdate",[_,t])}function ed(e){_.setProps({content:e})}function eu(){/* istanbul ignore else */if(false){}// Early bail-out
var e=_.state.isVisible;var t=_.state.isDestroyed;var r=!_.state.isEnabled;var n=tZ.isTouch&&!_.props.touch;var i=tT(_.props.duration,0,ra.duration);if(e||t||r||n){return}// Normalize `disabled` behavior across browsers.
// Firefox allows events on disabled elements, but Chrome doesn't.
// Using a wrapper element (i.e. <span>) is recommended.
if(M().hasAttribute("disabled")){return}S("onShow",[_],false);if(_.props.onShow(_)===false){return}_.state.isVisible=true;if(D()){x.style.visibility="visible"}H();K();if(!_.state.isMounted){x.style.transition="none"}// If flipping to the opposite side after hiding at least once, the
// animation will use the wrong placement without resetting the duration
if(D()){var o=O(),a=o.box,s=o.content;tV([a,s],0)}f=function e(){var e;if(!_.state.isVisible||c){return}c=true;// reflow
void x.offsetHeight;x.style.transition=_.props.moveTransition;if(D()&&_.props.animation){var t=O(),r=t.box,n=t.content;tV([r,n],i);tU([r,n],"visible")}F();L();tS(rm,_);// certain modifiers (e.g. `maxSize`) require a second update after the
// popper has been positioned for the first time
(e=_.popperInstance)==null?void 0:e.forceUpdate();S("onMount",[_]);if(_.props.animation&&D()){z(i,function(){_.state.isShown=true;S("onShown",[_])})}};er()}function ef(){/* istanbul ignore else */if(false){}// Early bail-out
var e=!_.state.isVisible;var t=_.state.isDestroyed;var r=!_.state.isEnabled;var n=tT(_.props.duration,1,ra.duration);if(e||t||r){return}S("onHide",[_],false);if(_.props.onHide(_)===false){return}_.state.isVisible=false;_.state.isShown=false;c=false;a=false;if(D()){x.style.visibility="hidden"}N();j();H(true);if(D()){var i=O(),o=i.box,s=i.content;if(_.props.animation){tV([o,s],n);tU([o,s],"hidden")}}F();L();if(_.props.animation){if(D()){B(n,_.unmount)}}else{_.unmount()}}function ep(e){/* istanbul ignore else */if(false){}C().addEventListener("mousemove",v);tS(rh,v);v(e)}function ev(){/* istanbul ignore else */if(false){}if(_.state.isVisible){_.hide()}if(!_.state.isMounted){return}et();// If a popper is not interactive, it will be appended outside the popper
// tree by default. This seems mainly for interactive tippies, but we should
// find a workaround if possible
en().forEach(function(e){e._tippy.unmount()});if(x.parentNode){x.parentNode.removeChild(x)}rm=rm.filter(function(e){return e!==_});_.state.isMounted=false;S("onHidden",[_])}function eh(){/* istanbul ignore else */if(false){}if(_.state.isDestroyed){return}_.clearDelayTimeouts();_.unmount();q();delete e._tippy;_.state.isDestroyed=true;S("onDestroy",[_])}}function rb(e,t){if(t===void 0){t={}}var r=ra.plugins.concat(t.plugins||[]);/* istanbul ignore else */if(false){}t2();var n=Object.assign({},t,{plugins:r});var i=tz(e);/* istanbul ignore else */if(false){var o,a}var s=i.reduce(function(e,t){var r=t&&rg(t,n);if(r){e.push(r)}return e},[]);return tR(e)?s[0]:s}rb.defaultProps=ra;rb.setDefaultProps=rl;rb.currentInput=tZ;var ry=function e(e){var t=e===void 0?{}:e,r=t.exclude,n=t.duration;rm.forEach(function(e){var t=false;if(r){t=tB(r)?e.reference===r:e.popper===r.popper}if(!t){var i=e.props.duration;e.setProps({duration:n});e.hide();if(!e.state.isDestroyed){e.setProps({duration:i})}}})};// every time the popper is destroyed (i.e. a new target), removing the styles
// and causing transitions to break for singletons when the console is open, but
// most notably for non-transform styles being used, `gpuAcceleration: false`.
var r_=Object.assign({},ez,{effect:function e(e){var t=e.state;var r={popper:{position:t.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};Object.assign(t.elements.popper.style,r.popper);t.styles=r;if(t.elements.arrow){Object.assign(t.elements.arrow.style,r.arrow)}// intentionally return no cleanup function
// return () => { ... }
}});var rw=function e(e,t){var r;if(t===void 0){t={}}/* istanbul ignore else */if(false){}var n=e;var i=[];var o=[];var a;var s=t.overrides;var l=[];var c=false;function d(){o=n.map(function(e){return tH(e.props.triggerTarget||e.reference)}).reduce(function(e,t){return e.concat(t)},[])}function u(){i=n.map(function(e){return e.reference})}function f(e){n.forEach(function(t){if(e){t.enable()}else{t.disable()}})}function p(e){return n.map(function(t){var r=t.setProps;t.setProps=function(n){r(n);if(t.reference===a){e.setProps(n)}};return function(){t.setProps=r}})}// have to pass singleton, as it maybe undefined on first call
function v(e,t){var r=o.indexOf(t);// bail-out
if(t===a){return}a=t;var l=(s||[]).concat("content").reduce(function(e,t){e[t]=n[r].props[t];return e},{});e.setProps(Object.assign({},l,{getReferenceClientRect:typeof l.getReferenceClientRect==="function"?l.getReferenceClientRect:function(){var e;return(e=i[r])==null?void 0:e.getBoundingClientRect()}}))}f(false);u();d();var h={fn:function e(){return{onDestroy:function e(){f(true)},onHidden:function e(){a=null},onClickOutside:function e(e){if(e.props.showOnCreate&&!c){c=true;a=null}},onShow:function e(e){if(e.props.showOnCreate&&!c){c=true;v(e,i[0])}},onTrigger:function e(e,t){v(e,t.currentTarget)}}}};var m=rb(tP(),Object.assign({},tO(t,["overrides"]),{plugins:[h].concat(t.plugins||[]),triggerTarget:o,popperOptions:Object.assign({},t.popperOptions,{modifiers:[].concat(((r=t.popperOptions)==null?void 0:r.modifiers)||[],[r_])})}));var g=m.show;m.show=function(e){g();// first time, showOnCreate or programmatic call with no params
// default to showing first instance
if(!a&&e==null){return v(m,i[0])}// triggered from event (do nothing as prepareInstance already called by onTrigger)
// programmatic call with no params when already visible (do nothing again)
if(a&&e==null){return}// target is index of instance
if(typeof e==="number"){return i[e]&&v(m,i[e])}// target is a child tippy instance
if(n.indexOf(e)>=0){var t=e.reference;return v(m,t)}// target is a ReferenceElement
if(i.indexOf(e)>=0){return v(m,e)}};m.showNext=function(){var e=i[0];if(!a){return m.show(0)}var t=i.indexOf(a);m.show(i[t+1]||e)};m.showPrevious=function(){var e=i[i.length-1];if(!a){return m.show(e)}var t=i.indexOf(a);var r=i[t-1]||e;m.show(r)};var b=m.setProps;m.setProps=function(e){s=e.overrides||s;b(e)};m.setInstances=function(e){f(true);l.forEach(function(e){return e()});n=e;f(false);u();d();l=p(m);m.setProps({triggerTarget:o})};l=p(m);return m};var rx=/* unused pure expression or super */null&&{mouseover:"mouseenter",focusin:"focus",click:"click"};/**
 * Creates a delegate instance that controls the creation of tippy instances
 * for child elements (`target` CSS selector).
 */function rk(e,t){/* istanbul ignore else */if(false){}var r=[];var n=[];var i=false;var o=t.target;var a=tO(t,["target"]);var s=Object.assign({},a,{trigger:"manual",touch:false});var l=Object.assign({touch:ra.touch},a,{showOnCreate:true});var c=rb(e,s);var d=tH(c);function u(e){if(!e.target||i){return}var r=e.target.closest(o);if(!r){return}// Get relevant trigger with fallbacks:
// 1. Check `data-tippy-trigger` attribute on target node
// 2. Fallback to `trigger` passed to `delegate()`
// 3. Fallback to `defaultProps.trigger`
var a=r.getAttribute("data-tippy-trigger")||t.trigger||ra.trigger;// @ts-ignore
if(r._tippy){return}if(e.type==="touchstart"&&typeof l.touch==="boolean"){return}if(e.type!=="touchstart"&&a.indexOf(rx[e.type])<0){return}var s=rb(r,l);if(s){n=n.concat(s)}}function f(e,t,n,i){if(i===void 0){i=false}e.addEventListener(t,n,i);r.push({node:e,eventType:t,handler:n,options:i})}function p(e){var t=e.reference;f(t,"touchstart",u,tA);f(t,"mouseover",u);f(t,"focusin",u);f(t,"click",u)}function v(){r.forEach(function(e){var t=e.node,r=e.eventType,n=e.handler,i=e.options;t.removeEventListener(r,n,i)});r=[]}function h(e){var t=e.destroy;var r=e.enable;var o=e.disable;e.destroy=function(e){if(e===void 0){e=true}if(e){n.forEach(function(e){e.destroy()})}n=[];v();t()};e.enable=function(){r();n.forEach(function(e){return e.enable()});i=false};e.disable=function(){o();n.forEach(function(e){return e.disable()});i=true};p(e)}d.forEach(h);return c}var rA=/* unused pure expression or super */null&&{name:"animateFill",defaultValue:false,fn:function e(e){var t;// @ts-ignore
if(!((t=e.props.render)!=null&&t.$$tippy)){if(false){}return{}}var r=rp(e.popper),n=r.box,i=r.content;var o=e.props.animateFill?rY():null;return{onCreate:function t(){if(o){n.insertBefore(o,n.firstElementChild);n.setAttribute("data-animatefill","");n.style.overflow="hidden";e.setProps({arrow:false,animation:"shift-away"})}},onMount:function e(){if(o){var e=n.style.transitionDuration;var t=Number(e.replace("ms",""));// The content should fade in after the backdrop has mostly filled the
// tooltip element. `clip-path` is the other alternative but is not
// well-supported and is buggy on some devices.
i.style.transitionDelay=Math.round(t/10)+"ms";o.style.transitionDuration=e;tU([o],"visible")}},onShow:function e(){if(o){o.style.transitionDuration="0ms"}},onHide:function e(){if(o){tU([o],"hidden")}}}}};function rY(){var e=tP();e.className=tw;tU([e],"hidden");return e}var rI=/* unused pure expression or super */null&&{clientX:0,clientY:0};var rT=/* unused pure expression or super */null&&[];function rD(e){var t=e.clientX,r=e.clientY;rI={clientX:t,clientY:r}}function rM(e){e.addEventListener("mousemove",rD)}function rC(e){e.removeEventListener("mousemove",rD)}var rO=/* unused pure expression or super */null&&{name:"followCursor",defaultValue:false,fn:function e(e){var t=e.reference;var r=tG(e.props.triggerTarget||t);var n=false;var i=false;var o=true;var a=e.props;function s(){return e.props.followCursor==="initial"&&e.state.isVisible}function l(){r.addEventListener("mousemove",u)}function c(){r.removeEventListener("mousemove",u)}function d(){n=true;e.setProps({getReferenceClientRect:null});n=false}function u(r){// If the instance is interactive, avoid updating the position unless it's
// over the reference element
var n=r.target?t.contains(r.target):true;var i=e.props.followCursor;var o=r.clientX,a=r.clientY;var s=t.getBoundingClientRect();var l=o-s.left;var c=a-s.top;if(n||!e.props.interactive){e.setProps({// @ts-ignore - unneeded DOMRect properties
getReferenceClientRect:function e(){var e=t.getBoundingClientRect();var r=o;var n=a;if(i==="initial"){r=e.left+l;n=e.top+c}var s=i==="horizontal"?e.top:n;var d=i==="vertical"?e.right:r;var u=i==="horizontal"?e.bottom:n;var f=i==="vertical"?e.left:r;return{width:d-f,height:u-s,top:s,right:d,bottom:u,left:f}}})}}function f(){if(e.props.followCursor){rT.push({instance:e,doc:r});rM(r)}}function p(){rT=rT.filter(function(t){return t.instance!==e});if(rT.filter(function(e){return e.doc===r}).length===0){rC(r)}}return{onCreate:f,onDestroy:p,onBeforeUpdate:function t(){a=e.props},onAfterUpdate:function t(t,r){var o=r.followCursor;if(n){return}if(o!==undefined&&a.followCursor!==o){p();if(o){f();if(e.state.isMounted&&!i&&!s()){l()}}else{c();d()}}},onMount:function t(){if(e.props.followCursor&&!i){if(o){u(rI);o=false}if(!s()){l()}}},onTrigger:function e(e,t){if(tj(t)){rI={clientX:t.clientX,clientY:t.clientY}}i=t.type==="focus"},onHidden:function t(){if(e.props.followCursor){d();c();o=true}}}}};function rE(e,t){var r;return{popperOptions:Object.assign({},e.popperOptions,{modifiers:[].concat((((r=e.popperOptions)==null?void 0:r.modifiers)||[]).filter(function(e){var r=e.name;return r!==t.name}),[t])})}}var rH=/* unused pure expression or super */null&&{name:"inlinePositioning",defaultValue:false,fn:function e(e){var t=e.reference;function r(){return!!e.props.inlinePositioning}var n;var i=-1;var o=false;var a=[];var s={name:"tippyInlinePositioning",enabled:true,phase:"afterWrite",fn:function t(t){var i=t.state;if(r()){if(a.indexOf(i.placement)!==-1){a=[]}if(n!==i.placement&&a.indexOf(i.placement)===-1){a.push(i.placement);e.setProps({// @ts-ignore - unneeded DOMRect properties
getReferenceClientRect:function e(){return l(i.placement)}})}n=i.placement}}};function l(e){return rS(tL(e),t.getBoundingClientRect(),tN(t.getClientRects()),i)}function c(t){o=true;e.setProps(t);o=false}function d(){if(!o){c(rE(e.props,s))}}return{onCreate:d,onAfterUpdate:d,onTrigger:function t(t,r){if(tj(r)){var n=tN(e.reference.getClientRects());var o=n.find(function(e){return e.left-2<=r.clientX&&e.right+2>=r.clientX&&e.top-2<=r.clientY&&e.bottom+2>=r.clientY});var a=n.indexOf(o);i=a>-1?a:i}},onHidden:function e(){i=-1}}}};function rS(e,t,r,n){// Not an inline element, or placement is not yet known
if(r.length<2||e===null){return t}// There are two rects and they are disjoined
if(r.length===2&&n>=0&&r[0].left>r[1].right){return r[n]||t}switch(e){case"top":case"bottom":{var i=r[0];var o=r[r.length-1];var a=e==="top";var s=i.top;var l=o.bottom;var c=a?i.left:o.left;var d=a?i.right:o.right;var u=d-c;var f=l-s;return{top:s,bottom:l,left:c,right:d,width:u,height:f}}case"left":case"right":{var p=Math.min.apply(Math,r.map(function(e){return e.left}));var v=Math.max.apply(Math,r.map(function(e){return e.right}));var h=r.filter(function(t){return e==="left"?t.left===p:t.right===v});var m=h[0].top;var g=h[h.length-1].bottom;var b=p;var y=v;var _=y-b;var w=g-m;return{top:m,bottom:g,left:b,right:y,width:_,height:w}}default:{return t}}}var rF=/* unused pure expression or super */null&&{name:"sticky",defaultValue:false,fn:function e(e){var t=e.reference,r=e.popper;function n(){return e.popperInstance?e.popperInstance.state.elements.reference:t}function i(t){return e.props.sticky===true||e.props.sticky===t}var o=null;var a=null;function s(){var t=i("reference")?n().getBoundingClientRect():null;var l=i("popper")?r.getBoundingClientRect():null;if(t&&rL(o,t)||l&&rL(a,l)){if(e.popperInstance){e.popperInstance.update()}}o=t;a=l;if(e.state.isMounted){requestAnimationFrame(s)}}return{onMount:function t(){if(e.props.sticky){s()}}}}};function rL(e,t){if(e&&t){return e.top!==t.top||e.right!==t.right||e.bottom!==t.bottom||e.left!==t.left}return true}rb.setDefaultProps({animation:false});/* export default */const rN=rb;//# sourceMappingURL=tippy-headless.esm.js.map
// EXTERNAL MODULE: external "ReactDOM"
var rW=r(75206);// CONCATENATED MODULE: ./node_modules/.pnpm/@tippyjs+react@4.2.6_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@tippyjs/react/headless/dist/tippy-react-headless.esm.js
function rP(e,t){if(e==null)return{};var r={};var n=Object.keys(e);var i,o;for(o=0;o<n.length;o++){i=n[o];if(t.indexOf(i)>=0)continue;r[i]=e[i]}return r}var rR=typeof window!=="undefined"&&typeof document!=="undefined";function rK(e,t){if(e){if(typeof e==="function"){e(t)}if(({}).hasOwnProperty.call(e,"current")){e.current=t}}}function rj(){return rR&&document.createElement("div")}function rB(e){var t={"data-placement":e.placement};if(e.referenceHidden){t["data-reference-hidden"]=""}if(e.escaped){t["data-escaped"]=""}return t}function rz(e,t){if(e===t){return true}else if(typeof e==="object"&&e!=null&&typeof t==="object"&&t!=null){if(Object.keys(e).length!==Object.keys(t).length){return false}for(var r in e){if(t.hasOwnProperty(r)){if(!rz(e[r],t[r])){return false}}else{return false}}return true}else{return false}}function rV(e){var t=[];e.forEach(function(e){if(!t.find(function(t){return rz(e,t)})){t.push(e)}});return t}function rU(e,t){var r,n;return Object.assign({},t,{popperOptions:Object.assign({},e.popperOptions,t.popperOptions,{modifiers:rV([].concat(((r=e.popperOptions)==null?void 0:r.modifiers)||[],((n=t.popperOptions)==null?void 0:n.modifiers)||[]))})})}var rG=rR?h.useLayoutEffect:h.useEffect;function rq(e){// Using refs instead of state as it's recommended to not store imperative
// values in state due to memory problems in React(?)
var t=(0,h.useRef)();if(!t.current){t.current=typeof e==="function"?e():e}return t.current}function rQ(e,t,r){r.split(/\s+/).forEach(function(r){if(r){e.classList[t](r)}})}var r$={name:"className",defaultValue:"",fn:function e(e){var t=e.popper.firstElementChild;var r=function t(){var t;return!!((t=e.props.render)==null?void 0:t.$$tippy)};function n(){if(e.props.className&&!r()){if(false){}return}rQ(t,"add",e.props.className)}function i(){if(r()){rQ(t,"remove",e.props.className)}}return{onCreate:n,onBeforeUpdate:i,onAfterUpdate:n}}};function rZ(e){function t(t){var r=t.children,n=t.content,i=t.visible,o=t.singleton,a=t.render,s=t.reference,l=t.disabled,c=l===void 0?false:l,d=t.ignoreAttributes,u=d===void 0?true:d,f=t.__source,p=t.__self,v=rP(t,["children","content","visible","singleton","render","reference","disabled","ignoreAttributes","__source","__self"]);var g=i!==undefined;var b=o!==undefined;var y=(0,h.useState)(false),_=y[0],w=y[1];var x=(0,h.useState)({}),k=x[0],A=x[1];var Y=(0,h.useState)(),I=Y[0],T=Y[1];var D=rq(function(){return{container:rj(),renders:1}});var M=Object.assign({ignoreAttributes:u},v,{content:D.container});if(g){if(false){}M.trigger="manual";M.hideOnClick=false}if(b){c=true}var C=M;var O=M.plugins||[];if(a){C=Object.assign({},M,{plugins:b&&o.data!=null?[].concat(O,[{fn:function e(){return{onTrigger:function e(e,t){var r=o.data.children.find(function(e){var r=e.instance;return r.reference===t.currentTarget});e.state.$$activeSingletonInstance=r.instance;T(r.content)}}}}]):O,render:function e(){return{popper:D.container}}})}var E=[s].concat(r?[r.type]:[]);// CREATE
rG(function(){var t=s;if(s&&s.hasOwnProperty("current")){t=s.current}var r=e(t||D.ref||rj(),Object.assign({},C,{plugins:[r$].concat(M.plugins||[])}));D.instance=r;if(c){r.disable()}if(i){r.show()}if(b){o.hook({instance:r,content:n,props:C,setSingletonContent:T})}w(true);return function(){r.destroy();o==null?void 0:o.cleanup(r)}},E);// UPDATE
rG(function(){var e;// Prevent this effect from running on 1st render
if(D.renders===1){D.renders++;return}var t=D.instance;t.setProps(rU(t.props,C));// Fixes #264
(e=t.popperInstance)==null?void 0:e.forceUpdate();if(c){t.disable()}else{t.enable()}if(g){if(i){t.show()}else{t.hide()}}if(b){o.hook({instance:t,content:n,props:C,setSingletonContent:T})}});rG(function(){var e;if(!a){return}var t=D.instance;t.setProps({popperOptions:Object.assign({},t.props.popperOptions,{modifiers:[].concat((((e=t.props.popperOptions)==null?void 0:e.modifiers)||[]).filter(function(e){var t=e.name;return t!=="$$tippyReact"}),[{name:"$$tippyReact",enabled:true,phase:"beforeWrite",requires:["computeStyles"],fn:function e(e){var t;var r=e.state;var n=(t=r.modifiersData)==null?void 0:t.hide;// WARNING: this is a high-risk path that can cause an infinite
// loop. This expression _must_ evaluate to false when required
if(k.placement!==r.placement||k.referenceHidden!==(n==null?void 0:n.isReferenceHidden)||k.escaped!==(n==null?void 0:n.hasPopperEscaped)){A({placement:r.placement,referenceHidden:n==null?void 0:n.isReferenceHidden,escaped:n==null?void 0:n.hasPopperEscaped})}r.attributes.popper={}}}])})})},[k.placement,k.referenceHidden,k.escaped].concat(E));return/*#__PURE__*/(m()).createElement(m().Fragment,null,r?/*#__PURE__*/(0,h.cloneElement)(r,{ref:function e(e){D.ref=e;rK(r.ref,e)}}):null,_&&/*#__PURE__*/(0,rW.createPortal)(a?a(rB(k),I,D.instance):n,D.container))}return t}function rX(e){return function t(t){var r=t===void 0?{}:t,n=r.disabled,i=n===void 0?false:n,o=r.overrides,a=o===void 0?[]:o;var s=useState(false),l=s[0],c=s[1];var d=rq({children:[],renders:1});rG(function(){if(!l){c(true);return}var t=d.children,r=d.sourceData;if(!r){if(false){}return}var n=e(t.map(function(e){return e.instance}),Object.assign({},r.props,{popperOptions:r.instance.props.popperOptions,overrides:a,plugins:[r$].concat(r.props.plugins||[])}));d.instance=n;if(i){n.disable()}return function(){n.destroy();d.children=t.filter(function(e){var t=e.instance;return!t.state.isDestroyed})}},[l]);rG(function(){if(!l){return}if(d.renders===1){d.renders++;return}var e=d.children,t=d.instance,r=d.sourceData;if(!(t&&r)){return}var n=r.props,o=n.content,s=rP(n,["content"]);t.setProps(rU(t.props,Object.assign({},s,{overrides:a})));t.setInstances(e.map(function(e){return e.instance}));if(i){t.disable()}else{t.enable()}});return useMemo(function(){var e={data:d,hook:function e(e){d.sourceData=e;d.setSingletonContent=e.setSingletonContent},cleanup:function e(){d.sourceData=null}};var t={hook:function e(e){var t,r;d.children=d.children.filter(function(t){var r=t.instance;return e.instance!==r});d.children.push(e);if(((t=d.instance)==null?void 0:t.state.isMounted)&&((r=d.instance)==null?void 0:r.state.$$activeSingletonInstance)===e.instance){d.setSingletonContent==null?void 0:d.setSingletonContent(e.content)}if(d.instance&&!d.instance.state.isDestroyed){d.instance.setInstances(d.children.map(function(e){return e.instance}))}},cleanup:function e(e){d.children=d.children.filter(function(t){return t.instance!==e});if(d.instance&&!d.instance.state.isDestroyed){d.instance.setInstances(d.children.map(function(e){return e.instance}))}}};return[e,t]},[])}}var rJ=function(e,t){return/*#__PURE__*/(0,h.forwardRef)(function r(r,n){var i=r.children,o=rP(r,["children"]);return(/*#__PURE__*/// If I spread them separately here, Babel adds the _extends ponyfill for
// some reason
(m()).createElement(e,Object.assign({},t,o),i?/*#__PURE__*/(0,h.cloneElement)(i,{ref:function e(e){rK(n,e);rK(i.ref,e)}}):null))})};var r0=/*#__PURE__*//* unused pure expression or super */null&&rX(createSingleton);var r1=/*#__PURE__*/rJ(/*#__PURE__*/rZ(rN),{render:function e(){return""}});/* export default */const r2=r1;//# sourceMappingURL=tippy-react-headless.esm.js.map
// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useAnimation.tsx
var r6=r(31569);// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Tooltip.tsx
function r4(){var e=(0,v._)(["\n        bottom: auto;\n        left: -4px;\n        top: 50%;\n        transform: translateY(-50%) rotate(45deg);\n      "]);r4=function t(){return e};return e}function r5(){var e=(0,v._)(["\n        bottom: auto;\n        top: -4px;\n        left: 50%;\n        transform: translateX(-50%) rotate(45deg);\n      "]);r5=function t(){return e};return e}function r3(){var e=(0,v._)(["\n        bottom: auto;\n        top: 50%;\n        left: auto;\n        right: -4px;\n        transform: translateY(-50%) rotate(45deg);\n      "]);r3=function t(){return e};return e}var r8={opacity:0,transform:"scale(0.8)"};var r7={tension:300,friction:15};var r9=e=>{var t=e.children,r=e.content,n=e.allowHTML,i=e.placement,o=i===void 0?"top":i,s=e.hideOnClick,l=e.delay,f=l===void 0?0:l,p=e.disabled,v=p===void 0?false:p,h=e.visible,m=e.wrapperCss;var g=(0,_._)((0,w/* .useSpring */.zh)(()=>r8),2),b=g[0],y=g[1];if(v)return t;var x=()=>{y.start({opacity:1,transform:"scale(1)",config:r7})};var k=e=>{var t=e.unmount;y.start((0,u._)((0,d._)({},r8),{onRest:t,config:(0,u._)((0,d._)({},r7),{clamp:true})}))};return/*#__PURE__*/(0,a/* .jsx */.Y)(r2,{render:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)(r6/* .AnimatedDiv */.LK,(0,u._)((0,d._)({style:b,hideOnOverflow:false},e),{css:nt.contentBox(o),children:r}))},animation:true,onMount:x,onHide:k,allowHTML:n,delay:[f,100],hideOnClick:s,placement:o,visible:h,zIndex:c/* .zIndex.highest */.fE.highest,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:m,children:t})})};/* export default */const ne=r9;var nt={contentBox:e=>/*#__PURE__*/(0,s/* .css */.AH)("max-width:250px;width:100%;background-color:",c/* .colorTokens.color.black.main */.I6.color.black.main,";color:",c/* .colorTokens.text.white */.I6.text.white,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";padding:",c/* .spacing["4"] */.YK["4"]," ",c/* .spacing["8"] */.YK["8"],";font-size:",c/* .fontSize["15"] */.J["15"],";line-height:",c/* .lineHeight["20"] */.K_["20"],";position:relative;&::before{content:'';height:8px;width:8px;background-color:",c/* .colorTokens.color.black.main */.I6.color.black.main,";position:absolute;bottom:-4px;left:50%;transform:translateX(-50%) rotate(45deg);",e==="right"&&(0,s/* .css */.AH)(r4())," ",e==="bottom"&&(0,s/* .css */.AH)(r5())," ",e==="left"&&(0,s/* .css */.AH)(r3()),"}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Box.tsx
function nr(){var e=(0,v._)(["\n      border: 1px solid ",";\n    "]);nr=function t(){return e};return e}function nn(){var e=(0,v._)(["\n      border-bottom: 1px solid ",";\n      padding: "," ",";\n    "]);nn=function t(){return e};return e}var ni=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.children,n=e.className,i=e.bordered,o=i===void 0?false:i,s=e.wrapperCss;return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{ref:t,className:n,css:[ns.wrapper(o),s],children:r})});ni.displayName="Box";var no=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.children,n=e.className,i=e.separator,o=i===void 0?false:i,s=e.tooltip;return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{ref:t,className:n,css:ns.title(o),children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:r}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:s,children:/*#__PURE__*/(0,a/* .jsx */.Y)(ne,{content:s,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"info",width:20,height:20})})})]})});no.displayName="BoxTitle";var na=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.children,n=e.className;return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{ref:t,className:n,css:ns.subtitle,children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:r})})});na.displayName="BoxSubtitle";var ns={wrapper:e=>/*#__PURE__*/(0,s/* .css */.AH)("background-color:",c/* .colorTokens.background.white */.I6.background.white,";border-radius:",c/* .borderRadius["8"] */.Vq["8"],";padding:",c/* .spacing["12"] */.YK["12"]," ",c/* .spacing["20"] */.YK["20"]," ",c/* .spacing["20"] */.YK["20"],";",e&&(0,s/* .css */.AH)(nr(),c/* .colorTokens.stroke.divider */.I6.stroke.divider)),title:e=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body("medium"),";color:",c/* .colorTokens.text.title */.I6.text.title,";display:flex;gap:",c/* .spacing["4"] */.YK["4"],";align-items:center;",e&&(0,s/* .css */.AH)(nn(),c/* .colorTokens.stroke.divider */.I6.stroke.divider,c/* .spacing["12"] */.YK["12"],c/* .spacing["20"] */.YK["20"]),"    & > div{height:20px;svg{color:",c/* .colorTokens.icon.hints */.I6.icon.hints,";}}& > span{display:inline-block;}"),subtitle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";")};// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Button.tsx
var nl=r(25074);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_object_without_properties.js + 1 modules
var nc=r(7084);// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/config.ts
var nd=r(74412);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/types.ts
var nu=r(49842);// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/useVisibilityControl.tsx
/**
 * Custom hook to control the visibility of fields based on the provided visibility key and context.
 *
 * @param {string} visibilityKey - The key used to determine the visibility of the field.
 * @returns {boolean} - Returns true if the field should be visible, false otherwise.
 */var nf=function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"";return(0,h.useMemo)(()=>{var t;// If no visibility key provided, always show the field
if(!(0,nu/* .isDefined */.O9)(e)){return true}var r=(0,_._)((e===null||e===void 0?void 0:e.split("."))||[],2),n=r[0],i=r[1];if(!(0,nu/* .isDefined */.O9)(n)||!(0,nu/* .isDefined */.O9)(i)){return true}var o=nd/* .tutorConfig */.P===null||nd/* .tutorConfig */.P===void 0?void 0:(t=nd/* .tutorConfig.visibility_control */.P.visibility_control)===null||t===void 0?void 0:t[n];if(!o){return true}var a=nd/* .tutorConfig.current_user.roles */.P.current_user.roles;var s=a.includes("administrator")?"admin":"instructor";var l="".concat(i,"_").concat(s);if(!Object.keys(o).includes(l)){return true}return o[l]==="on"},[e])};/* export default */const np=nf;// CONCATENATED MODULE: ./assets/src/js/v3/shared/hoc/withVisibilityControl.tsx
var nv=e=>{return t=>{var r=t.visibilityKey,n=(0,nc._)(t,["visibilityKey"]);var i=np(r);if(!i){return null}// @ts-ignore
return/*#__PURE__*/(0,a/* .jsx */.Y)(e,(0,d._)({},n))}};// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/style-utils.ts
var nh=r(52874);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/LoadingSpinner.tsx
var nm=r(56705);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/util.ts + 4 modules
var ng=r(77794);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormFieldWrapper.tsx
function nb(){var e=(0,v._)(["\n      opacity: 0.5;\n    "]);nb=function t(){return e};return e}function ny(){var e=(0,v._)(["\n      display: none;\n    "]);ny=function t(){return e};return e}function n_(){var e=(0,v._)(["\n      flex-direction: row;\n      align-items: center;\n      justify-content: space-between;\n      gap: ",";\n    "]);n_=function t(){return e};return e}function nw(){var e=(0,v._)(["\n        padding: 0 "," 0 ",";\n      "]);nw=function t(){return e};return e}function nx(){var e=(0,v._)(["\n        border-radius: 0;\n        border: none;\n        box-shadow: none;\n      "]);nx=function t(){return e};return e}function nk(){var e=(0,v._)(["\n        border-color: transparent;\n      "]);nk=function t(){return e};return e}function nA(){var e=(0,v._)(["\n          outline-color: ",";\n          background-color: ",";\n        "]);nA=function t(){return e};return e}function nY(){var e=(0,v._)(["\n          border-color: ",";\n        "]);nY=function t(){return e};return e}function nI(){var e=(0,v._)(["\n          color: ",";\n        "]);nI=function t(){return e};return e}function nT(){var e=(0,v._)(["\n        border-color: ",";\n        background-color: ",";\n      "]);nT=function t(){return e};return e}function nD(){var e=(0,v._)(["\n        border-color: ",";\n        background-color: ",";\n      "]);nD=function t(){return e};return e}function nM(){var e=(0,v._)(["\n      justify-content: end;\n    "]);nM=function t(){return e};return e}function nC(){var e=(0,v._)(["\n      color: ",";\n    "]);nC=function t(){return e};return e}function nO(){var e=(0,v._)(["\n      ",";\n    "]);nO=function t(){return e};return e}var nE=e=>{var t=e.field,r=e.fieldState,n=e.children,i=e.disabled,o=i===void 0?false:i,s=e.readOnly,l=s===void 0?false:s,d=e.label,u=e.isInlineLabel,f=u===void 0?false:u,v=e.variant,h=e.loading,m=e.placeholder,g=e.helpText,_=e.isHidden,w=_===void 0?false:_,x=e.removeBorder,k=x===void 0?false:x,A=e.characterCount,Y=e.isSecondary,I=Y===void 0?false:Y,T=e.inputStyle,D=e.wrapperCss,M=e.inputContainerCss,C=e.onClickAiButton,O=e.isMagicAi,E=O===void 0?false:O,H=e.generateWithAi,S=H===void 0?false:H,F=e.replaceEntireLabel,L=F===void 0?false:F;var N;var W=(0,ng/* .nanoid */.Ak)();var P=[nS.input({variant:v,hasFieldError:!!r.error,removeBorder:k,readOnly:l,hasHelpText:!!g,isSecondary:I,isMagicAi:E})];if((0,nu/* .isDefined */.O9)(T)){P.push(T)}var R=/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:nS.inputWrapper,children:[n({id:W,name:t.name,css:P,"aria-invalid":r.error?"true":"false",disabled:o,readOnly:l,placeholder:m,className:"tutor-input-field"}),h&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:nS.loader,children:/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* ["default"] */.Ay,{size:20,color:c/* .colorTokens.icon["default"] */.I6.icon["default"]})})]});return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[nS.container({disabled:o,isHidden:w}),D],"data-testid":"form-field-wrapper",children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[nS.inputContainer(f),M],children:[(d||g)&&/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:nS.labelContainer,children:[d&&/*#__PURE__*/(0,a/* .jsxs */.FD)("label",{htmlFor:W,css:nS.label(f,L),children:[d,/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:S,children:/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",onClick:()=>{C===null||C===void 0?void 0:C()},css:nS.aiButton,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"magicAiColorize",width:32,height:32})})})]}),g&&!L&&/*#__PURE__*/(0,a/* .jsx */.Y)(ne,{content:g,placement:"top",allowHTML:true,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"info",width:20,height:20})})]}),A?/*#__PURE__*/(0,a/* .jsx */.Y)(ne,{placement:"right",hideOnClick:false,content:A.maxLimit-A.inputCharacter>=0?A.maxLimit-A.inputCharacter:(0,p.__)("Limit exceeded","tutor"),children:R}):R]}),((N=r.error)===null||N===void 0?void 0:N.message)&&/*#__PURE__*/(0,a/* .jsxs */.FD)("p",{css:nS.errorLabel(!!r.error,f),children:[/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{style:nS.alertIcon,name:"info",width:20,height:20})," ",r.error.message]})]})};/* export default */const nH=nE;var nS={container:e=>{var t=e.disabled,r=e.isHidden;return/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;position:relative;background:inherit;width:100%;",t&&(0,s/* .css */.AH)(nb())," ",r&&(0,s/* .css */.AH)(ny()))},inputContainer:e=>/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";width:100%;",e&&(0,s/* .css */.AH)(n_(),c/* .spacing["12"] */.YK["12"])),input:e=>/*#__PURE__*/(0,s/* .css */.AH)("&.tutor-input-field{",g/* .typography.body */.I.body("regular"),";width:100%;border-radius:",c/* .borderRadius["6"] */.Vq["6"],";border:1px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";padding:",c/* .spacing["8"] */.YK["8"]," ",c/* .spacing["16"] */.YK["16"],";color:",c/* .colorTokens.text.title */.I6.text.title,";appearance:textfield;&:not(textarea){height:40px;}",e.hasHelpText&&(0,s/* .css */.AH)(nw(),c/* .spacing["32"] */.YK["32"],c/* .spacing["12"] */.YK["12"])," ",e.removeBorder&&(0,s/* .css */.AH)(nx())," ",e.isSecondary&&(0,s/* .css */.AH)(nk()),":focus{",nh/* .styleUtils.inputFocus */.x.inputFocus,";",e.isMagicAi&&(0,s/* .css */.AH)(nA(),c/* .colorTokens.stroke.magicAi */.I6.stroke.magicAi,c/* .colorTokens.background.magicAi["8"] */.I6.background.magicAi["8"])," ",e.hasFieldError&&(0,s/* .css */.AH)(nY(),c/* .colorTokens.stroke.danger */.I6.stroke.danger),"}::-webkit-outer-spin-button,::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}::placeholder{",g/* .typography.caption */.I.caption("regular"),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";",e.isSecondary&&(0,s/* .css */.AH)(nI(),c/* .colorTokens.text.hints */.I6.text.hints),"}",e.hasFieldError&&(0,s/* .css */.AH)(nT(),c/* .colorTokens.stroke.danger */.I6.stroke.danger,c/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail)," ",e.readOnly&&(0,s/* .css */.AH)(nD(),c/* .colorTokens.background.disable */.I6.background.disable,c/* .colorTokens.background.disable */.I6.background.disable),"}"),errorLabel:(e,t)=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";line-height:",c/* .lineHeight["20"] */.K_["20"],";display:flex;align-items:start;margin-top:",c/* .spacing["4"] */.YK["4"],";",t&&(0,s/* .css */.AH)(nM())," ",e&&(0,s/* .css */.AH)(nC(),c/* .colorTokens.text.status.onHold */.I6.text.status.onHold),"    & svg{margin-right:",c/* .spacing["2"] */.YK["2"],";transform:rotate(180deg);}"),labelContainer:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";> div{display:flex;color:",c/* .colorTokens.color.black["30"] */.I6.color.black["30"],";}"),label:(e,t)=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";margin:0px;width:",t?"100%":"auto",";color:",c/* .colorTokens.text.title */.I6.text.title,";display:flex;align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";",e&&(0,s/* .css */.AH)(nO(),g/* .typography.caption */.I.caption())),aiButton:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";width:32px;height:32px;border-radius:",c/* .borderRadius["4"] */.Vq["4"],";display:flex;align-items:center;justify-content:center;:disabled{cursor:not-allowed;}&:focus,&:active,&:hover{background:none;}&:focus-visible{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";}"),inputWrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;"),loader:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;top:50%;right:",c/* .spacing["12"] */.YK["12"],";transform:translateY(-50%);display:flex;"),alertIcon:/*#__PURE__*/(0,s/* .css */.AH)("flex-shrink:0;")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormInputWithContent.tsx
function nF(){var e=(0,v._)(["\n      border: 1px solid ",";\n      border-radius: ",";\n      box-shadow: ",";\n      background-color: ",";\n    "]);nF=function t(){return e};return e}function nL(){var e=(0,v._)(["\n      border-color: ",";\n      background-color: ",";\n    "]);nL=function t(){return e};return e}function nN(){var e=(0,v._)(["\n        border-color: ",";\n      "]);nN=function t(){return e};return e}function nW(){var e=(0,v._)(["\n          padding-",": ",";\n        "]);nW=function t(){return e};return e}function nP(){var e=(0,v._)(["\n            padding-",": ",";\n          "]);nP=function t(){return e};return e}function nR(){var e=(0,v._)(["\n          font-size: ",";\n          font-weight: ",";\n          height: 34px;\n          ",";\n        "]);nR=function t(){return e};return e}function nK(){var e=(0,v._)(["\n            padding-",": ",";\n          "]);nK=function t(){return e};return e}function nj(){var e=(0,v._)(["\n          font-size: ",";\n          height: 32px;\n          ",";\n        "]);nj=function t(){return e};return e}function nB(){var e=(0,v._)(["\n      ","\n    "]);nB=function t(){return e};return e}function nz(){var e=(0,v._)(["\n      min-width: 32px;\n      height: 32px;\n      padding-inline: ",";\n    "]);nz=function t(){return e};return e}function nV(){var e=(0,v._)(["\n      border-right: 1px solid ",";\n    "]);nV=function t(){return e};return e}function nU(){var e=(0,v._)(["\n      ","\n    "]);nU=function t(){return e};return e}function nG(){var e=(0,v._)(["\n      height: 32px;\n      min-width: 32px;\n      padding-inline: ",";\n    "]);nG=function t(){return e};return e}function nq(){var e=(0,v._)(["\n      border-left: 1px solid ",";\n    "]);nq=function t(){return e};return e}var nQ=e=>{var t=e.label,r=e.content,n=e.contentPosition,i=n===void 0?"left":n,o=e.showVerticalBar,s=o===void 0?true:o,l=e.size,c=l===void 0?"regular":l,f=e.type,p=f===void 0?"text":f,v=e.field,m=e.fieldState,g=e.disabled,b=e.readOnly,y=e.loading,_=e.placeholder,w=e.helpText,x=e.onChange,k=e.onKeyDown,A=e.isHidden,Y=e.wrapperCss,I=e.contentCss,T=e.formFieldWrapperCss,D=e.inputContainerCss,M=e.removeBorder,C=M===void 0?false:M,O=e.selectOnFocus,E=O===void 0?false:O,H=e.isInlineLabel,S=H===void 0?false:H;var F=(0,h.useRef)(null);return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:t,field:v,fieldState:m,disabled:g,readOnly:b,loading:y,placeholder:_,helpText:w,isHidden:A,removeBorder:C,isInlineLabel:S,wrapperCss:T,inputContainerCss:D,children:e=>{var t;var n=e.css,o=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[nZ.inputWrapper(!!m.error,C),Y],children:[i==="left"&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:[nZ.inputLeftContent(s,c),I],children:r}),/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},v,o),{type:"text",value:(t=v.value)!==null&&t!==void 0?t:"",onChange:e=>{var t=p==="number"?e.target.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1"):e.target.value;v.onChange(t);if(x){x(t)}},onKeyDown:e=>k===null||k===void 0?void 0:k(e.key),css:[n,nZ.input(i,s,c)],autoComplete:"off",ref:e=>{v.ref(e);// @ts-ignore
F.current=e;// this is not ideal but it is the only way to set ref to the input element
},onFocus:()=>{if(!E||!F.current){return}F.current.select()},"data-input":true})),i==="right"&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:[nZ.inputRightContent(s,c),I],children:r})]})}})};/* export default */const n$=nv(nQ);var nZ={inputWrapper:(e,t)=>/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;",!t&&(0,s/* .css */.AH)(nF(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"],c/* .borderRadius["6"] */.Vq["6"],c/* .shadow.input */.r7.input,c/* .colorTokens.background.white */.I6.background.white)," ",e&&(0,s/* .css */.AH)(nL(),c/* .colorTokens.stroke.danger */.I6.stroke.danger,c/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail),";&:focus-within{",nh/* .styleUtils.inputFocus */.x.inputFocus,";",e&&(0,s/* .css */.AH)(nN(),c/* .colorTokens.stroke.danger */.I6.stroke.danger),"}"),input:(e,t,r)=>/*#__PURE__*/(0,s/* .css */.AH)("&.tutor-input-field:not(textarea){",g/* .typography.body */.I.body(),";border:none;box-shadow:none;background-color:transparent;padding-",e,":0;",t&&(0,s/* .css */.AH)(nW(),e,c/* .spacing["10"] */.YK["10"]),";",r==="large"&&(0,s/* .css */.AH)(nR(),c/* .fontSize["24"] */.J["24"],c/* .fontWeight.medium */.Wy.medium,t&&(0,s/* .css */.AH)(nP(),e,c/* .spacing["12"] */.YK["12"]))," ",r==="small"&&(0,s/* .css */.AH)(nj(),c/* .fontSize["16"] */.J["16"],t&&(0,s/* .css */.AH)(nK(),e,c/* .spacing["4"] */.YK["4"])),"  \n      &:focus{box-shadow:none;outline:none;}}"),inputLeftContent:(e,t)=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small()," ",nh/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",c/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",c/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,s/* .css */.AH)(nB(),g/* .typography.body */.I.body())," ",t==="small"&&(0,s/* .css */.AH)(nz(),c/* .spacing["4"] */.YK["4"])," ",e&&(0,s/* .css */.AH)(nV(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"])),inputRightContent:(e,t)=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small()," ",nh/* .styleUtils.flexCenter */.x.flexCenter(),"    height:40px;min-width:48px;color:",c/* .colorTokens.icon.subdued */.I6.icon.subdued,";padding-inline:",c/* .spacing["12"] */.YK["12"],";",t==="large"&&(0,s/* .css */.AH)(nU(),g/* .typography.body */.I.body())," ",t==="small"&&(0,s/* .css */.AH)(nG(),c/* .spacing["4"] */.YK["4"])," ",e&&(0,s/* .css */.AH)(nq(),c/* .colorTokens.stroke["default"] */.I6.stroke["default"]))};// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/useSelectKeyboardNavigation.ts
var nX=e=>{var t=e.options,r=e.isOpen,n=e.onSelect,i=e.onClose,o=e.selectedValue;var a=(0,_._)((0,h.useState)(-1),2),s=a[0],l=a[1];var c=(0,h.useCallback)(e=>{if(!r)return;var o=(e,r)=>{var n;var i=e;var o=r==="down"?1:-1;do{i+=o;if(i<0)i=t.length-1;if(i>=t.length)i=0}while(i>=0&&i<t.length&&t[i].disabled)if((n=t[i])===null||n===void 0?void 0:n.disabled){return e}return i};switch(e.key){case"ArrowDown":e.preventDefault();l(e=>{var t=o(e===-1?0:e,"down");return t});break;case"ArrowUp":e.preventDefault();l(e=>{var t=o(e===-1?0:e,"up");return t});break;case"Enter":e.preventDefault();e.stopPropagation();if(s>=0&&s<t.length){var a=t[s];if(!a.disabled){i();n(a)}}break;case"Escape":e.preventDefault();e.stopPropagation();i();break;default:break}},[r,t,s,n,i]);(0,h.useEffect)(()=>{if(r){if(s===-1){var e=t.findIndex(e=>e.value===o);var n=e>=0?e:t.findIndex(e=>!e.disabled);l(n)}document.addEventListener("keydown",c,true);return()=>document.removeEventListener("keydown",c,true)}},[r,c,t,o,s]);(0,h.useEffect)(()=>{if(!r){l(-1)}},[r]);var d=(0,h.useCallback)(e=>{var r;if(!((r=t[e])===null||r===void 0?void 0:r.disabled)){l(e)}},[t]);return{activeIndex:s,setActiveIndex:d}};// EXTERNAL MODULE: ./assets/src/js/v3/shared/config/constants.ts
var nJ=r(19393);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/FocusTrap.tsx
var n0=e=>{var t=e.children,r=e.blurPrevious,n=r===void 0?false:r;var i=(0,h.useRef)(null);var o=(0,h.useRef)(null);(0,h.useEffect)(()=>{var e=i.current;if(!e){return}o.current=document.activeElement;if(n&&o.current&&o.current!==document.body){o.current.blur()}var t=e=>{if(!e||!e.isConnected){return false}var t=getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&!e.hidden&&e.offsetParent!==null};var r=()=>{var r='a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';return Array.from(e.querySelectorAll(r)).filter(e=>{return!e.hasAttribute("disabled")&&t(e)})};var a=()=>{var t=document.querySelectorAll('[data-focus-trap="true"]');return t.length>0&&t[t.length-1]===e};var s=t=>{if(!a()||t.key!=="Tab"){return}var n=r();if(n.length===0){return}var i=n[0];var o=n[n.length-1];var s=document.activeElement;if(!e.contains(s)&&document.body!==s){t.preventDefault();i.focus();return}if(t.shiftKey&&s===i){t.preventDefault();o.focus();return}if(!t.shiftKey&&s===o){t.preventDefault();i.focus();return}};document.addEventListener("keydown",s,true);return()=>{document.removeEventListener("keydown",s,true);if(o.current&&t(o.current)){o.current.focus()}};// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);return/*#__PURE__*/(0,h.cloneElement)(h.Children.only(t),{ref:i,"data-focus-trap":"true",tabIndex:-1})};/* export default */const n1=n0;// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/modals/Modal.tsx
var n2=r(17944);// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/useScrollLock.ts
var n6=null;var n4=[];var n5=null;var n3=()=>{if(n6!==null)return n6;var e=document.createElement("div");e.style.visibility="hidden";e.style.overflow="scroll";e.style.width="100px";document.body.appendChild(e);var t=document.createElement("div");t.style.width="100%";e.appendChild(t);n6=e.offsetWidth-t.offsetWidth;document.body.removeChild(e);return n6};var n8=()=>{if(n5){return}var e=n3();var t=window.innerWidth>document.documentElement.clientWidth;n5={overflow:document.body.style.overflow,paddingRight:document.body.style.paddingRight};document.body.style.overflow="hidden";if(t&&e>0){var r=parseInt(window.getComputedStyle(document.body).paddingRight||"0",10);document.body.style.paddingRight="".concat(r+e,"px")}};var n7=()=>{if(!n5){return}document.body.style.overflow=n5.overflow;document.body.style.paddingRight=n5.paddingRight;n5=null};var n9=()=>{var e=Symbol("scroll-lock");n4.push(e);if(n4.length===1){n8()}return e};var ie=new Set;var it=e=>{var t=n4.indexOf(e);if(t===-1){return}n4.splice(t,1);ie.delete(e);if(n4.length===0&&ie.size===0){n7()}};var ir=function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:true;var t=(0,h.useRef)(null);(0,h.useEffect)(()=>{if(!e){if(t.current){it(t.current);t.current=null}return}t.current=n9();return()=>{if(t.current){var e=t.current;t.current=null;ie.add(e);requestAnimationFrame(()=>{it(e)})}}},[e])};// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/usePortalPopover.tsx
var ii={SAFE_MARGIN:12,MAX_OFFSET_VERTICAL:6,MAX_OFFSET_HORIZONTAL:12,CENTER_OFFSET:8};var io=4;var ia={TOP:"top",TOP_LEFT:"topLeft",TOP_RIGHT:"topRight",RIGHT:"right",RIGHT_TOP:"rightTop",RIGHT_BOTTOM:"rightBottom",BOTTOM:"bottom",BOTTOM_LEFT:"bottomLeft",BOTTOM_RIGHT:"bottomRight",LEFT:"left",LEFT_TOP:"leftTop",LEFT_BOTTOM:"leftBottom",MIDDLE:"middle",ABSOLUTE_CENTER:"absoluteCenter"};var is=e=>{var t={[ia.TOP]:ia.TOP,[ia.TOP_LEFT]:ia.TOP_RIGHT,[ia.TOP_RIGHT]:ia.TOP_LEFT,[ia.RIGHT]:ia.LEFT,[ia.RIGHT_TOP]:ia.LEFT_TOP,[ia.RIGHT_BOTTOM]:ia.LEFT_BOTTOM,[ia.BOTTOM]:ia.BOTTOM,[ia.BOTTOM_LEFT]:ia.BOTTOM_RIGHT,[ia.BOTTOM_RIGHT]:ia.BOTTOM_LEFT,[ia.LEFT]:ia.RIGHT,[ia.LEFT_TOP]:ia.RIGHT_TOP,[ia.LEFT_BOTTOM]:ia.RIGHT_BOTTOM,[ia.MIDDLE]:ia.MIDDLE,[ia.ABSOLUTE_CENTER]:ia.ABSOLUTE_CENTER};return t[e]||e};var il=e=>{return{top:e.top,left:-e.left}};var ic=(e,t)=>{var r=t.width,n=t.height;return{top:e.top<0,bottom:e.top+n>window.innerHeight,left:e.left<0,right:e.left+r>window.innerWidth}};var id=(e,t)=>{return e.startsWith("top")&&t.top||e.startsWith("bottom")&&t.bottom||e.startsWith("left")&&t.left||e.startsWith("right")&&t.right};var iu=(e,t,r,n,i)=>{var o=r.width,a=r.height;var s=i.top,l=i.left;var c=t.left+t.width/2-o/2;var d=t.top+t.height/2-a/2;var u={[ia.TOP]:{top:t.top-a-n,left:c},[ia.TOP_LEFT]:{top:t.top-a-n,left:t.left},[ia.TOP_RIGHT]:{top:t.top-a-n,left:t.right-o},[ia.BOTTOM]:{top:t.bottom+n,left:c},[ia.BOTTOM_LEFT]:{top:t.bottom+n,left:t.left},[ia.BOTTOM_RIGHT]:{top:t.bottom+n,left:t.right-o},[ia.LEFT]:{top:d,left:t.left-o-n},[ia.LEFT_TOP]:{top:t.top,left:t.left-o-n},[ia.LEFT_BOTTOM]:{top:t.bottom-a,left:t.left-o-n},[ia.RIGHT]:{top:d,left:t.right+n},[ia.RIGHT_TOP]:{top:t.top,left:t.right+n},[ia.RIGHT_BOTTOM]:{top:t.bottom-a,left:t.right+n},[ia.MIDDLE]:{top:d,left:c},[ia.ABSOLUTE_CENTER]:{top:window.innerHeight/2-a/2,left:window.innerWidth/2-o/2}};var f=u[e]||u[ia.BOTTOM];return{top:f.top+s,left:f.left+l}};var ip=(e,t,r,n,i,o)=>{var a={[ia.TOP]:ia.BOTTOM,[ia.TOP_LEFT]:ia.BOTTOM_LEFT,[ia.TOP_RIGHT]:ia.BOTTOM_RIGHT,[ia.BOTTOM]:ia.TOP,[ia.BOTTOM_LEFT]:ia.TOP_LEFT,[ia.BOTTOM_RIGHT]:ia.TOP_RIGHT,[ia.LEFT]:ia.RIGHT,[ia.LEFT_TOP]:ia.RIGHT_TOP,[ia.LEFT_BOTTOM]:ia.RIGHT_BOTTOM,[ia.RIGHT]:ia.LEFT,[ia.RIGHT_TOP]:ia.LEFT_TOP,[ia.RIGHT_BOTTOM]:ia.LEFT_BOTTOM,[ia.MIDDLE]:ia.MIDDLE,[ia.ABSOLUTE_CENTER]:ia.ABSOLUTE_CENTER};var s=ic(e,r);var l=id(t,s);if(!l){return{position:e,placement:t}}// Try opposite placement
var c=a[t];var d=iu(c,n,r,i,o);var u=ic(d,r);var f=id(c,u);if(!f){return{position:d,placement:c}}return{position:e,placement:t}};var iv=(e,t,r,n)=>{var i=n.width,o=n.height;// Skip arrow for covered triggers or special placements
var a=[ia.MIDDLE,ia.ABSOLUTE_CENTER].includes(e);var s=r.left<t.left+ii.SAFE_MARGIN&&r.left+i>t.right-ii.SAFE_MARGIN&&r.top<t.top+ii.SAFE_MARGIN&&r.top+o>t.bottom-ii.SAFE_MARGIN;if(a||s)return{};var l=e.startsWith("top")||e.startsWith("bottom");var c=e.startsWith("left")||e.startsWith("right");if(l){var d=t.left+t.width/2;var u=Math.max(ii.SAFE_MARGIN,Math.min(i-ii.MAX_OFFSET_VERTICAL,d-r.left))-ii.CENTER_OFFSET;if(nJ/* .isRTL */.V8){u=i-u-ii.CENTER_OFFSET*2}return{arrowLeft:u}}if(c){var f=t.top+t.height/2;var p=Math.max(ii.SAFE_MARGIN,Math.min(o-ii.MAX_OFFSET_HORIZONTAL,f-r.top))-ii.CENTER_OFFSET;return{arrowTop:p}}return{}};var ih=function e(e,t){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:io;var n=t.width,i=t.height;return{left:Math.max(r,Math.min(window.innerWidth-n-r,e.left)),top:Math.max(r,Math.min(window.innerHeight-i-r,e.top))}};var im=e=>{var t=e.isOpen,r=e.triggerRef,n=e.placement,i=n===void 0?ia.BOTTOM:n,o=e.arrow,a=o===void 0?false:o,s=e.gap,l=s===void 0?10:s,c=e.autoAdjustOverflow,f=c===void 0?true:c,p=e.positionModifier,v=p===void 0?{top:0,left:0}:p,m=e.dependencies,g=m===void 0?[]:m;var b=(0,h.useMemo)(()=>r||{current:null},[r]);var y=(0,h.useRef)(null);var w=(0,_._)((0,h.useState)(0),2),x=w[0],k=w[1];var A=(0,_._)((0,h.useState)({left:0,top:0,placement:ia.BOTTOM}),2),Y=A[0],I=A[1];var T=(0,h.useMemo)(()=>{return nJ/* .isRTL */.V8?is(i):i},[i]);var D=(0,h.useMemo)(()=>{return nJ/* .isRTL */.V8?il(v):v},[v]);(0,h.useEffect)(()=>{if(!b.current)return;k(b.current.getBoundingClientRect().width)},[b]);(0,h.useEffect)(()=>{if(!t||!b.current||!y.current)return;var e=b.current.getBoundingClientRect();var r=y.current.getBoundingClientRect();var n={width:r.width||e.width,height:r.height};var i=iu(T,e,n,l,D);var o=T;if(f){var s=ip(i,T,n,e,l,D);i=s.position;o=s.placement}i=ih(i,n);var c=a?iv(o,e,i,n):{};I((0,d._)((0,u._)((0,d._)({},i),{placement:o}),c))},[b,y,t,T,D,l,a,f,// eslint-disable-next-line react-hooks/exhaustive-deps
...g]);return{position:Y,triggerWidth:x,triggerRef:b,popoverRef:y}};var ig=e=>{var t=e.isOpen,r=e.children,n=e.onClickOutside,i=e.onEscape,o=e.animationType,s=o===void 0?r6/* .AnimationType.slideDown */.J6.slideDown:o;var l=(0,n2/* .useModal */.h)().hasModalOnStack;ir(t);(0,h.useEffect)(()=>{var e=e=>{if(e.key==="Escape"){i===null||i===void 0?void 0:i()}};if(!t)return;document.addEventListener("keydown",e,true);return()=>{document.removeEventListener("keydown",e,true)}},[t,l,i]);var c=(0,r6/* .useAnimation */.sM)({data:t,animationType:s}).transitions;return c((e,t)=>{if(!t){return null}return/*#__PURE__*/(0,rW.createPortal)(/*#__PURE__*/(0,a/* .jsx */.Y)(r6/* .AnimatedDiv */.LK,{css:ib.wrapper,style:e,children:/*#__PURE__*/(0,a/* .jsx */.Y)(n1,{children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{className:"tutor-portal-popover",role:"presentation",children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ib.backdrop,onKeyUp:ng/* .noop */.lQ,onClick:e=>{e.stopPropagation();n===null||n===void 0?void 0:n()}}),r]})})}),document.body)})};var ib={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:fixed;z-index:",c/* .zIndex.highest */.fE.highest,";inset:0;"),backdrop:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.centeredFlex */.x.centeredFlex,";position:fixed;inset:0;z-index:",c/* .zIndex.negative */.fE.negative,";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/molecules/Popover.tsx
function iy(){var e=(0,v._)(["\n              border-left: 8px solid transparent;\n              border-right: 8px solid transparent;\n              border-top: 8px solid ",";\n              border-bottom: none;\n              left: ",";\n              bottom: -8px;\n              transform: ",";\n            "]);iy=function t(){return e};return e}function i_(){var e=(0,v._)(["\n              border-left: 8px solid transparent;\n              border-right: 8px solid transparent;\n              border-bottom: 8px solid ",";\n              border-top: none;\n              left: ",";\n              top: -8px;\n              transform: ",";\n            "]);i_=function t(){return e};return e}function iw(){var e=(0,v._)(["\n              border-top: 8px solid transparent;\n              border-bottom: 8px solid transparent;\n              border-left: 8px solid ",";\n              border-right: none;\n              right: -8px;\n              top: ",";\n              transform: ",";\n            "]);iw=function t(){return e};return e}function ix(){var e=(0,v._)(["\n              border-top: 8px solid transparent;\n              border-bottom: 8px solid transparent;\n              border-right: 8px solid ",";\n              border-left: none;\n              left: -8px;\n              top: ",";\n              transform: ",";\n            "]);ix=function t(){return e};return e}function ik(){var e=(0,v._)(["\n            content: '';\n            position: absolute;\n            width: 0;\n            height: 0;\n            border-color: transparent;\n            border-style: solid;\n            ","\n            ","\n            ","\n            ","\n          "]);ik=function t(){return e};return e}var iA=e=>{var t=e.children,r=e.placement,n=r===void 0?ia.BOTTOM:r,i=e.triggerRef,o=e.isOpen,s=e.gap,l=e.maxWidth,c=e.closePopover,d=e.closeOnEscape,u=d===void 0?true:d,f=e.animationType,p=f===void 0?r6/* .AnimationType.slideLeft */.J6.slideLeft:f,v=e.arrow,h=v===void 0?false:v,m=e.border,g=m===void 0?false:m,b=e.autoAdjustOverflow,y=b===void 0?true:b,_=e.positionModifier,w=_===void 0?{top:0,left:0}:_,x=e.dependencies,k=x===void 0?[]:x;var A=im({triggerRef:i,isOpen:o,autoAdjustOverflow:y,placement:n,arrow:h,gap:s,positionModifier:w,dependencies:k}),Y=A.position,I=A.triggerWidth,T=A.popoverRef;return/*#__PURE__*/(0,a/* .jsx */.Y)(ig,{isOpen:o,onClickOutside:c,animationType:p,onEscape:u?c:undefined,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:iY.wrapper({placement:nJ/* .isRTL */.V8?is(Y.placement):Y.placement,hideArrow:!h||Y.arrowLeft===undefined&&Y.arrowTop===undefined,arrowLeft:Y.arrowLeft,arrowTop:Y.arrowTop}),style:{left:Y.left,top:Y.top,maxWidth:l!==null&&l!==void 0?l:I},ref:T,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:iY.content({border:g}),children:t})})})};var iY={wrapper:e=>{var t=e.placement,r=e.hideArrow,n=e.arrowLeft,i=e.arrowTop;return/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;width:100%;z-index:",c/* .zIndex.dropdown */.fE.dropdown,";&::before{",t&&!r?(0,s/* .css */.AH)(ik(),t.startsWith("top")&&(0,s/* .css */.AH)(iy(),c/* .colorTokens.stroke.white */.I6.stroke.white,n!==undefined?"".concat(n,"px"):"50%",n===undefined?"translateX(-50%)":"none"),t.startsWith("bottom")&&(0,s/* .css */.AH)(i_(),c/* .colorTokens.stroke.white */.I6.stroke.white,n!==undefined?"".concat(n,"px"):"50%",n===undefined?"translateX(-50%)":"none"),t.startsWith("left")&&(0,s/* .css */.AH)(iw(),c/* .colorTokens.stroke.white */.I6.stroke.white,i!==undefined?"".concat(i,"px"):"50%",i===undefined?"translateY(-50%)":"none"),t.startsWith("right")&&(0,s/* .css */.AH)(ix(),c/* .colorTokens.stroke.white */.I6.stroke.white,i!==undefined?"".concat(i,"px"):"50%",i===undefined?"translateY(-50%)":"none")):"","}")},content:e=>{var t=e.border,r=t===void 0?false:t;return/*#__PURE__*/(0,s/* .css */.AH)("background-color:",c/* .colorTokens.background.white */.I6.background.white,";box-shadow:",c/* .shadow.popover */.r7.popover,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";border:",r?"1px solid ".concat(c/* .colorTokens.stroke.divider */.I6.stroke.divider):"none",";::-webkit-scrollbar{background-color:",c/* .colorTokens.background.white */.I6.background.white,";width:10px;}::-webkit-scrollbar-thumb{background-color:",c/* .colorTokens.action.secondary["default"] */.I6.action.secondary["default"],";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";}")}};/* export default */const iI=iA;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormSelectInput.tsx
function iT(){var e=(0,v._)(["\n      &::before {\n        content: '';\n        position: absolute;\n        inset: 0;\n        background: ",";\n        color: ",";\n        border: 1px solid transparent;\n        -webkit-mask:\n          linear-gradient(#fff 0 0) padding-box,\n          linear-gradient(#fff 0 0);\n        -webkit-mask-composite: xor;\n        mask-composite: exclude;\n        border-radius: 6px;\n      }\n    "]);iT=function t(){return e};return e}function iD(){var e=(0,v._)(["\n        height: 32px;\n        padding-top: ",";\n        padding-bottom: ",";\n      "]);iD=function t(){return e};return e}function iM(){var e=(0,v._)(["\n        padding-left: ",";\n      "]);iM=function t(){return e};return e}function iC(){var e=(0,v._)(["\n          height: 48px;\n          padding-bottom: ",";\n        "]);iC=function t(){return e};return e}function iO(){var e=(0,v._)(["\n        height: 56px;\n        padding-bottom: ",";\n\n        ","\n      "]);iO=function t(){return e};return e}function iE(){var e=(0,v._)(["\n        background-color: ",";\n      "]);iE=function t(){return e};return e}function iH(){var e=(0,v._)(["\n        position: relative;\n        border: none;\n        background: transparent;\n      "]);iH=function t(){return e};return e}function iS(){var e=(0,v._)(["\n          outline-color: ",";\n          background-color: ",";\n        "]);iS=function t(){return e};return e}function iF(){var e=(0,v._)(["\n          border-color: ",";\n          background-color: ",";\n        "]);iF=function t(){return e};return e}function iL(){var e=(0,v._)(["\n      bottom: ",";\n    "]);iL=function t(){return e};return e}function iN(){var e=(0,v._)(["\n      padding-left: calc("," + 1px);\n    "]);iN=function t(){return e};return e}function iW(){var e=(0,v._)(["\n        color: ",";\n\n        &:hover {\n          text-decoration: underline;\n        }\n      "]);iW=function t(){return e};return e}function iP(){var e=(0,v._)(["\n      min-width: 200px;\n    "]);iP=function t(){return e};return e}function iR(){var e=(0,v._)(["\n      background-color: ",";\n    "]);iR=function t(){return e};return e}function iK(){var e=(0,v._)(["\n      background-color: ",";\n      position: relative;\n\n      &::before {\n        content: '';\n        position: absolute;\n        top: 0;\n        left: 0;\n        width: 3px;\n        height: 100%;\n        background-color: ",";\n        border-radius: 0 "," "," 0;\n      }\n    "]);iK=function t(){return e};return e}function ij(){var e=(0,v._)(["\n      transform: rotate(180deg);\n    "]);ij=function t(){return e};return e}var iB=e=>{var t=e.size,r=t===void 0?"regular":t,n=e.leftIconPadding,i=n===void 0?48:n,o=e.wrapperCss,l=e.options,c=e.field,f=e.fieldState,v=e.onChange,m=v===void 0?ng/* .noop */.lQ:v,g=e.label,w=e.placeholder,x=w===void 0?"":w,k=e.disabled,A=e.readOnly,Y=e.loading,I=e.isSearchable,T=I===void 0?false:I,D=e.isInlineLabel,M=e.hideCaret,C=e.listLabel,O=e.isClearable,E=O===void 0?false:O,H=e.helpText,S=e.removeOptionsMinWidth,F=S===void 0?false:S,L=e.leftIcon,N=e.iconSize,W=e.removeBorder,P=e.dataAttribute,R=e.isSecondary,K=R===void 0?false:R,j=e.isMagicAi,B=j===void 0?false:j,z=e.isAiOutline,V=z===void 0?false:z,U=e.selectOnFocus,G=e.optionItemCss;var q;var Q=N!==null&&N!==void 0?N:r==="small"?20:32;var $=(0,h.useCallback)(()=>l.find(e=>e.value===c.value)||{label:"",value:"",description:""},[c.value,l]);var Z=(0,h.useMemo)(()=>l.some(e=>(0,nu/* .isDefined */.O9)(e.description)),[l]);var X=(0,_._)((0,h.useState)((q=$())===null||q===void 0?void 0:q.label),2),J=X[0],ee=X[1];var et=(0,_._)((0,h.useState)(false),2),er=et[0],en=et[1];var ei=(0,_._)((0,h.useState)(""),2),eo=ei[0],ea=ei[1];var es=(0,_._)((0,h.useState)(false),2),el=es[0],ec=es[1];var ed=(0,h.useRef)(null);var eu=(0,h.useRef)(null);var ef=(0,h.useRef)(null);var ep=(0,h.useRef)(null);var ev=(0,h.useMemo)(()=>{if(T){return l.filter(e=>{var t=e.label;return t.toLowerCase().includes(eo.toLowerCase())})}return l},[eo,T,l]);var eh=(0,h.useMemo)(()=>{return l.find(e=>e.value===c.value)},[c.value,l]);var em=(0,d._)({},(0,nu/* .isDefined */.O9)(P)&&{[P]:true});(0,h.useEffect)(()=>{var e;ee((e=$())===null||e===void 0?void 0:e.label)},[c.value,$]);(0,h.useEffect)(()=>{if(el){var e;ee((e=$())===null||e===void 0?void 0:e.label)}},[$,el]);var eg=(e,t)=>{t===null||t===void 0?void 0:t.stopPropagation();if(!e.disabled){ec(false);en(false);ea("");c.onChange(e.value);m(e)}};var eb=nX({options:ev,isOpen:el,selectedValue:c.value,onSelect:eg,onClose:()=>{ec(false);en(false);ea("")}}),ey=eb.activeIndex,e_=eb.setActiveIndex;(0,h.useEffect)(()=>{if(el&&ey>=0&&ep.current){ep.current.scrollIntoView({block:"nearest",behavior:"smooth"})}},[el,ey]);return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{fieldState:f,field:c,label:g,disabled:k||l.length===0,readOnly:A,loading:Y,isInlineLabel:D,helpText:H,removeBorder:W,isSecondary:K,isMagicAi:B,children:e=>{var t,n;var v=e.css,h=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:iV.mainWrapper,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:iV.inputWrapper(V),ref:eu,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:iV.leftIcon,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:L,children:L}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:eh===null||eh===void 0?void 0:eh.icon,children:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:e,width:Q,height:Q})})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:/*#__PURE__*/(0,s/* .css */.AH)({width:"100%"}),children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},h,em),{ref:e=>{c.ref(e);// @ts-ignore
ed.current=e;// this is not ideal but it is the only way to set ref to the input element
},className:"tutor-input-field",css:[v,o,iV.input({hasLeftIcon:!!L||!!(eh===null||eh===void 0?void 0:eh.icon),leftIconPadding:i,hasDescription:Z,hasError:!!f.error,isMagicAi:B,isAiOutline:V,size:r})],autoComplete:"off",readOnly:A||!T,placeholder:x,value:er?eo:J,title:J,onClick:e=>{var t;e.stopPropagation();ec(e=>!e);(t=ed.current)===null||t===void 0?void 0:t.focus()},onKeyDown:e=>{if(e.key==="Enter"){var t;e.preventDefault();ec(e=>!e);(t=ed.current)===null||t===void 0?void 0:t.focus()}if(e.key==="Tab"){ec(false)}},onFocus:U&&T?e=>{e.target.select()}:undefined,onChange:e=>{ee(e.target.value);if(T){en(true);ea(e.target.value)}},"data-select":true})),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:Z,children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:iV.description({hasLeftIcon:!!L,leftIconPadding:i,size:r}),title:(t=$())===null||t===void 0?void 0:t.description,children:(n=$())===null||n===void 0?void 0:n.description})})]}),!M&&!Y&&/*#__PURE__*/(0,a/* .jsx */.Y)("button",{tabIndex:-1,type:"button",css:iV.caretButton({isOpen:el}),onClick:()=>{var e;ec(e=>!e);(e=ed.current)===null||e===void 0?void 0:e.focus()},disabled:k||A||l.length===0,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"chevronDown",width:r==="small"?16:20,height:r==="small"?16:20})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(iI,{triggerRef:eu,isOpen:el,dependencies:[ev.length],animationType:r6/* .AnimationType.slideDown */.J6.slideDown,closePopover:()=>{ec(false);en(false);ea("")},children:/*#__PURE__*/(0,a/* .jsxs */.FD)("ul",{css:[iV.options(F)],children:[!!C&&/*#__PURE__*/(0,a/* .jsx */.Y)("li",{css:iV.listLabel,children:C}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:ev.length>0,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{css:iV.emptyState,children:(0,p.__)("No options available","tutor")}),children:ev.map((e,t)=>/*#__PURE__*/(0,a/* .jsx */.Y)("li",{ref:e.value===c.value?ef:ey===t?ep:null,css:[iV.optionItem({isSelected:e.value===c.value,isActive:t===ey,isDisabled:!!e.disabled}),G],children:/*#__PURE__*/(0,a/* .jsxs */.FD)("button",{type:"button",css:iV.label,onClick:t=>{if(!e.disabled){eg(e,t)}},disabled:e.disabled,title:e.label,onMouseOver:()=>e_(t),onMouseLeave:()=>t!==ey&&e_(-1),onFocus:()=>e_(t),"aria-selected":ey===t,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:e.icon,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:e.icon,width:Q,height:Q})}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:e.label})]})},String(e.value)))}),E&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:iV.clearButton({isDisabled:J===""}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"text",disabled:J==="",icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"delete"}),onClick:()=>{c.onChange(null);ee("");ea("");ec(false)},children:(0,p.__)("Clear","tutor")})})]})})]})}})};/* export default */const iz=iB;var iV={mainWrapper:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;"),inputWrapper:function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:false;return/*#__PURE__*/(0,s/* .css */.AH)("width:100%;display:flex;justify-content:space-between;align-items:center;position:relative;",e&&(0,s/* .css */.AH)(iT(),c/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1,c/* .colorTokens.text.primary */.I6.text.primary))},leftIcon:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;left:",c/* .spacing["8"] */.YK["8"],";",nh/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;height:100%;color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";z-index:",c/* .zIndex.positive */.fE.positive,";"),input:e=>{var t=e.hasLeftIcon,r=e.leftIconPadding,n=e.hasDescription,i=e.hasError,o=i===void 0?false:i,a=e.isMagicAi,l=a===void 0?false:a,d=e.isAiOutline,u=d===void 0?false:d,f=e.size;return/*#__PURE__*/(0,s/* .css */.AH)("&.tutor-input-field:not(textarea){",g/* .typography.body */.I.body(),";width:100%;cursor:pointer;padding-right:",c/* .spacing["32"] */.YK["32"],";",nh/* .styleUtils.textEllipsis */.x.textEllipsis,";background-color:transparent;background-color:",c/* .colorTokens.background.white */.I6.background.white,";",f==="small"&&(0,s/* .css */.AH)(iD(),c/* .spacing["6"] */.YK["6"],c/* .spacing["6"] */.YK["6"])," ",t&&(0,s/* .css */.AH)(iM(),c/* .spacing */.YK[r])," ",n&&(0,s/* .css */.AH)(iO(),c/* .spacing["24"] */.YK["24"],f==="small"&&(0,s/* .css */.AH)(iC(),c/* .spacing["20"] */.YK["20"]))," ",o&&(0,s/* .css */.AH)(iE(),c/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail)," ",u&&(0,s/* .css */.AH)(iH()),":focus{",nh/* .styleUtils.inputFocus */.x.inputFocus,";",l&&(0,s/* .css */.AH)(iS(),c/* .colorTokens.stroke.magicAi */.I6.stroke.magicAi,c/* .colorTokens.background.magicAi["8"] */.I6.background.magicAi["8"])," ",o&&(0,s/* .css */.AH)(iF(),c/* .colorTokens.stroke.danger */.I6.stroke.danger,c/* .colorTokens.background.status.errorFail */.I6.background.status.errorFail),"}}")},description:e=>{var t=e.hasLeftIcon,r=e.leftIconPadding,n=e.size;return/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";",nh/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),"    color:",c/* .colorTokens.text.hints */.I6.text.hints,";position:absolute;bottom:",c/* .spacing["8"] */.YK["8"],";padding-inline:calc(",c/* .spacing["16"] */.YK["16"]," + 1px) ",c/* .spacing["32"] */.YK["32"],";",n==="small"&&(0,s/* .css */.AH)(iL(),c/* .spacing["4"] */.YK["4"])," ",t&&(0,s/* .css */.AH)(iN(),c/* .spacing */.YK[r]))},listLabel:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";min-height:40px;display:flex;align-items:center;padding-left:",c/* .spacing["16"] */.YK["16"],";"),clearButton:e=>{var t=e.isDisabled,r=t===void 0?false:t;return/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["4"] */.YK["4"]," ",c/* .spacing["8"] */.YK["8"],";border-top:1px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";& > button{padding:0;width:100%;font-size:",c/* .fontSize["12"] */.J["12"],";> span{justify-content:center;}",!r&&(0,s/* .css */.AH)(iW(),c/* .colorTokens.text.title */.I6.text.title),"}")},options:e=>/*#__PURE__*/(0,s/* .css */.AH)("z-index:",c/* .zIndex.dropdown */.fE.dropdown,";background-color:",c/* .colorTokens.background.white */.I6.background.white,";list-style-type:none;box-shadow:",c/* .shadow.popover */.r7.popover,";padding:",c/* .spacing["4"] */.YK["4"]," 0;margin:0;max-height:500px;border-radius:",c/* .borderRadius["6"] */.Vq["6"],";",nh/* .styleUtils.overflowYAuto */.x.overflowYAuto,";scrollbar-gutter:auto;",!e&&(0,s/* .css */.AH)(iP())),optionItem:e=>{var t=e.isSelected,r=t===void 0?false:t,n=e.isActive,i=n===void 0?false:n,o=e.isDisabled,a=o===void 0?false:o;return/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";min-height:36px;height:100%;width:100%;display:flex;align-items:center;transition:background-color 0.3s ease-in-out;cursor:",a?"not-allowed":"pointer",";opacity:",a?.5:1,";",i&&(0,s/* .css */.AH)(iR(),c/* .colorTokens.background.hover */.I6.background.hover),"    &:hover{background-color:",!a&&c/* .colorTokens.background.hover */.I6.background.hover,";}",!a&&r&&(0,s/* .css */.AH)(iK(),c/* .colorTokens.background.active */.I6.background.active,c/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],c/* .borderRadius["6"] */.Vq["6"],c/* .borderRadius["6"] */.Vq["6"]))},label:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",nh/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),";color:",c/* .colorTokens.text.title */.I6.text.title,";width:100%;height:100%;display:flex;align-items:center;gap:",c/* .spacing["8"] */.YK["8"],";margin:0 ",c/* .spacing["12"] */.YK["12"],";padding:",c/* .spacing["6"] */.YK["6"]," 0;text-align:left;line-height:",c/* .lineHeight["24"] */.K_["24"],";word-break:break-all;cursor:pointer;&:hover,&:focus,&:active{background-color:transparent;color:",c/* .colorTokens.text.title */.I6.text.title,";}span{flex-shrink:0;",nh/* .styleUtils.text.ellipsis */.x.text.ellipsis(1),"      width:100%;}svg{flex-shrink:0;}"),arrowUpDown:/*#__PURE__*/(0,s/* .css */.AH)("color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";display:flex;justify-content:center;align-items:center;margin-top:",c/* .spacing["2"] */.YK["2"],";"),optionsContainer:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;overflow:hidden auto;min-width:16px;max-width:calc(100% - 32px);"),caretButton:e=>{var t=e.isOpen,r=t===void 0?false:t;return/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";position:absolute;right:",c/* .spacing["4"] */.YK["4"],";display:flex;align-items:center;transition:transform 0.3s ease-in-out;color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";border-radius:",c/* .borderRadius["4"] */.Vq["4"],";padding:",c/* .spacing["6"] */.YK["6"],";height:100%;&:focus,&:active,&:hover{background:none;color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";}&:focus-visible{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";}",r&&(0,s/* .css */.AH)(ij()))},emptyState:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.flexCenter */.x.flexCenter(),";padding:",c/* .spacing["8"] */.YK["8"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/utils/currency.ts
var iU,iG,iq,iQ,i$;var iZ,iX,iJ,i0,i1;var i2=e=>{var t=e.symbol,r=t===void 0?"$":t,n=e.position,i=n===void 0?"left":n,o=e.thousandSeparator,a=o===void 0?",":o,s=e.decimalSeparator,l=s===void 0?".":s,c=e.fraction_digits,d=c===void 0?2:c;return e=>{var t=e=>{var t=e.toFixed(d);var r=(0,_._)(t.split("."),2),n=r[0],i=r[1];var o=n.replace(/\B(?=(\d{3})+(?!\d))/g,a);return i?"".concat(o).concat(l).concat(i):o};var n=t(Number(e));if(i==="left"){return"".concat(r).concat(n)}return"".concat(n).concat(r)}};var i6=i2({symbol:(iU=(iZ=nd/* .tutorConfig.tutor_currency */.P.tutor_currency)===null||iZ===void 0?void 0:iZ.symbol)!==null&&iU!==void 0?iU:"$",position:(iG=(iX=nd/* .tutorConfig.tutor_currency */.P.tutor_currency)===null||iX===void 0?void 0:iX.position)!==null&&iG!==void 0?iG:"left",thousandSeparator:(iq=(iJ=nd/* .tutorConfig.tutor_currency */.P.tutor_currency)===null||iJ===void 0?void 0:iJ.thousand_separator)!==null&&iq!==void 0?iq:",",decimalSeparator:(iQ=(i0=nd/* .tutorConfig.tutor_currency */.P.tutor_currency)===null||i0===void 0?void 0:i0.decimal_separator)!==null&&iQ!==void 0?iQ:".",fraction_digits:Number((i$=(i1=nd/* .tutorConfig.tutor_currency */.P.tutor_currency)===null||i1===void 0?void 0:i1.no_of_decimal)!==null&&i$!==void 0?i$:2)});var i4=e=>{var t,r,n;var i,o,a;var s=(t=(i=tutorConfig.tutor_currency)===null||i===void 0?void 0:i.currency)!==null&&t!==void 0?t:"USD";var l=(r=(o=tutorConfig.local)===null||o===void 0?void 0:o.replace("_","-"))!==null&&r!==void 0?r:"en-US";var c=Number((n=(a=tutorConfig.tutor_currency)===null||a===void 0?void 0:a.no_of_decimal)!==null&&n!==void 0?n:2);var d=new Intl.NumberFormat(l,{style:"currency",currency:s,minimumFractionDigits:c});return d.format(e)};var i5=e=>{var t=e.discount_type,r=e.discount_amount,n=e.total;var i=i3({discount_amount:r,discount_type:t,total:n});return n-i};var i3=e=>{var t=e.discount_type,r=e.discount_amount,n=e.total;if(t==="flat"){return r}return n*(r/100)};// CONCATENATED MODULE: ./assets/src/js/v3/shared/utils/validation.ts
var i8=()=>({required:{value:true,message:(0,p.__)("This field is required","tutor")}});var i7=e=>{var t=e.maxValue,r=e.message;return{maxLength:{value:t,message:r||__("Max. value should be ".concat(t),"tutor")}}};var i9=/^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}$/;var oe=/^(?:[a-z][a-z\d+.-]*:\/\/|(?:[a-z\d-]+\.)+[a-z\d-]+\/)/i;var ot=()=>({validate:e=>{var t=e===null||e===void 0?void 0:e.trim();if(t&&!i9.test(t)){return __("Invalid email address entered!","tutor")}return undefined}});var or=function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.allowEmail,r=t===void 0?false:t;return{validate:e=>{var t=e===null||e===void 0?void 0:e.trim();if(!t){return undefined}if(oe.test(t)){return __("This field should not be a URL.","tutor")}if(!r&&i9.test(t)){return __("This field should not be an email.","tutor")}return undefined}}};var on=()=>({validate:e=>{if((e===null||e===void 0?void 0:e.amount)===undefined){return __("The field is required","tutor")}return undefined}});var oi=e=>{if(!isValid(new Date(e||""))){return __("Invalid date entered!","tutor")}return undefined};var oo=e=>({validate:t=>{if(t&&e<t.length){return(0,p.__)("Maximum ".concat(e," character supported"),"tutor")}return undefined}});var oa=e=>{if(!e){return undefined}var t=__("Invalid time entered!","tutor");var r=_sliced_to_array(e.split(":"),2),n=r[0],i=r[1];if(!n||!i){return t}var o=_sliced_to_array(i.split(" "),2),a=o[0],s=o[1];if(!a||!s){return t}if(n.length!==2||a.length!==2){return t}if(Number(n)<1||Number(n)>12){return t}if(Number(a)<0||Number(a)>59){return t}if(!["am","pm"].includes(s.toLowerCase())){return t}return undefined};// EXTERNAL MODULE: ./assets/src/js/v3/shared/components/ErrorBoundary.tsx
var os=r(27246);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/modals/BasicModalWrapper.tsx
function ol(){var e=(0,v._)(["\n      max-width: 100vw;\n      width: 100vw;\n      height: 95vh;\n    "]);ol=function t(){return e};return e}function oc(){var e=(0,v._)(["\n      position: absolute;\n      right: ",";\n      top: ",";\n    "]);oc=function t(){return e};return e}function od(){var e=(0,v._)(["\n      height: calc(100% - ","px);\n    "]);od=function t(){return e};return e}var ou=e=>{var t=e.children,r=e.onClose,n=e.title,i=e.subtitle,o=e.icon,s=e.entireHeader,l=e.actions,c=e.fullScreen,d=e.modalStyle,u=e.maxWidth,f=u===void 0?nJ/* .modal.BASIC_MODAL_MAX_WIDTH */.yl.BASIC_MODAL_MAX_WIDTH:u,p=e.isCloseAble,v=p===void 0?true:p,h=e.blurTriggerElement,m=h===void 0?true:h;ir();return/*#__PURE__*/(0,a/* .jsx */.Y)(n1,{blurPrevious:m,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[op.container({isFullScreen:c}),d],style:{maxWidth:"".concat(f,"px")},children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:op.header({hasEntireHeader:!!s}),children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:!s,fallback:s,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:op.headerContent,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:op.iconWithTitle,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o,children:o}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:n,children:/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:op.title,children:n})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:i,children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:op.subtitle,children:i})})]})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:op.actionsWrapper({hasEntireHeader:!!s}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:l,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:v,children:/*#__PURE__*/(0,a/* .jsx */.Y)("button",{"data-testid":"close-modal",type:"button",css:op.closeButton,onClick:r,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"timesThin",width:24,height:24})})}),children:l})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:op.content({isFullScreen:c}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(os/* ["default"] */.A,{children:t})})]})})};/* export default */const of=ou;var op={container:e=>{var t=e.isFullScreen;return/*#__PURE__*/(0,s/* .css */.AH)("position:relative;background:",c/* .colorTokens.background.white */.I6.background.white,";box-shadow:",c/* .shadow.modal */.r7.modal,";border-radius:",c/* .borderRadius["10"] */.Vq["10"],";overflow:hidden;top:50%;left:50%;transform:translate(-50%,-50%);",t&&(0,s/* .css */.AH)(ol())," ",c/* .Breakpoint.smallTablet */.EA.smallTablet,"{width:90%;}")},header:e=>{var t=e.hasEntireHeader;return/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;width:100%;height:",!t?"".concat(nJ/* .modal.BASIC_MODAL_HEADER_HEIGHT */.yl.BASIC_MODAL_HEADER_HEIGHT,"px"):"auto",";background:",c/* .colorTokens.background.white */.I6.background.white,";border-bottom:",!t?"1px solid ".concat(c/* .colorTokens.stroke.divider */.I6.stroke.divider):"none",";padding-inline:",c/* .spacing["16"] */.YK["16"],";")},headerContent:/*#__PURE__*/(0,s/* .css */.AH)("place-self:center start;display:inline-flex;align-items:center;gap:",c/* .spacing["12"] */.YK["12"],";"),iconWithTitle:/*#__PURE__*/(0,s/* .css */.AH)("display:inline-flex;align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";"),title:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body("medium"),";color:",c/* .colorTokens.text.title */.I6.text.title,";"),subtitle:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.text.ellipsis */.x.text.ellipsis(1)," ",g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";"),actionsWrapper:e=>{var t=e.hasEntireHeader;return/*#__PURE__*/(0,s/* .css */.AH)("place-self:center end;display:inline-flex;gap:",c/* .spacing["16"] */.YK["16"],";",t&&(0,s/* .css */.AH)(oc(),c/* .spacing["16"] */.YK["16"],c/* .spacing["16"] */.YK["16"]))},closeButton:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:",c/* .borderRadius.circle */.Vq.circle,";background:",c/* .colorTokens.background.white */.I6.background.white,";&:focus,&:active,&:hover{background:",c/* .colorTokens.background.white */.I6.background.white,";}svg{color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";transition:color 0.3s ease-in-out;}:hover{svg{color:",c/* .colorTokens.icon.hover */.I6.icon.hover,";}}:focus{box-shadow:",c/* .shadow.focus */.r7.focus,";}"),content:e=>{var t=e.isFullScreen;return/*#__PURE__*/(0,s/* .css */.AH)("background-color:",c/* .colorTokens.background.white */.I6.background.white,";overflow-y:auto;max-height:90vh;",t&&(0,s/* .css */.AH)(od(),nJ/* .modal.BASIC_MODAL_HEADER_HEIGHT */.yl.BASIC_MODAL_HEADER_HEIGHT))}};// EXTERNAL MODULE: ./assets/src/js/v3/shared/hooks/useFormWithGlobalError.ts
var ov=r(34092);// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/CheckBox.tsx
function oh(){var e=(0,v._)(["\n      cursor: not-allowed;\n    "]);oh=function t(){return e};return e}function om(){var e=(0,v._)(["\n      color: ",";\n    "]);om=function t(){return e};return e}function og(){var e=(0,v._)(["\n        margin-right: ",";\n      "]);og=function t(){return e};return e}function ob(){var e=(0,v._)(["\n        background-color: ",";\n      "]);ob=function t(){return e};return e}function oy(){var e=(0,v._)(["\n      & + span::before {\n        background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='2' fill='none'%3E%3Crect width='10' height='1.5' y='.25' fill='%23fff' rx='.75'/%3E%3C/svg%3E\");\n        background-repeat: no-repeat;\n        background-size: 10px;\n        background-position: center center;\n        background-color: ",";\n        border: 0.5px solid ",";\n      }\n    "]);oy=function t(){return e};return e}function o_(){var e=(0,v._)(["\n      & + span {\n        cursor: not-allowed;\n\n        &::before {\n          border-color: ",";\n        }\n      }\n    "]);o_=function t(){return e};return e}var ow=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.id,n=r===void 0?(0,ng/* .nanoid */.Ak)():r,i=e.name,o=e.labelCss,s=e.inputCss,l=e.label,c=l===void 0?"":l,f=e.checked,p=e.value,v=e.disabled,h=v===void 0?false:v,g=e.onChange,b=e.onBlur,y=e.isIndeterminate,_=y===void 0?false:y;var w=e=>{g===null||g===void 0?void 0:g(!_?e.target.checked:true,e)};var x=e=>{if(typeof e==="string"){return e}if(typeof e==="number"||typeof e==="boolean"||e===null){return String(e)}if(e===undefined){return""}if(/*#__PURE__*/(m()).isValidElement(e)){var t;var r=(t=e.props)===null||t===void 0?void 0:t.children;if(typeof r==="string"){return r}if(Array.isArray(r)){return r.map(e=>typeof e==="string"?e:"").filter(Boolean).join(" ")}}return""};return/*#__PURE__*/(0,a/* .jsxs */.FD)("label",{htmlFor:n,css:[ox.container({disabled:h}),o],children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},e),{ref:t,id:n,name:i,type:"checkbox",value:p,checked:!!f,disabled:h,"aria-invalid":e["aria-invalid"],onChange:w,onBlur:b,css:[s,ox.checkbox({label:!!c,isIndeterminate:_,disabled:h})]})),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:[ox.label({isDisabled:h}),o],title:x(c),children:c})]})});var ox={container:e=>{var t=e.disabled,r=t===void 0?false:t;return/*#__PURE__*/(0,s/* .css */.AH)("position:relative;display:flex;align-items:center;cursor:pointer;user-select:none;color:",c/* .colorTokens.text.title */.I6.text.title,";",r&&(0,s/* .css */.AH)(oh()))},label:e=>{var t=e.isDisabled,r=t===void 0?false:t;return/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.title */.I6.text.title,";",r&&(0,s/* .css */.AH)(om(),c/* .colorTokens.text.disable */.I6.text.disable))},checkbox:e=>{var t=e.label,r=e.isIndeterminate,n=e.disabled;return/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;display:none !important;opacity:0 !important;height:0;width:0;& + span{position:relative;cursor:pointer;display:inline-flex;align-items:center;",t&&(0,s/* .css */.AH)(og(),c/* .spacing["10"] */.YK["10"]),"}& + span::before{content:'';background-color:",c/* .colorTokens.background.white */.I6.background.white,";border:1px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:3px;width:20px;height:20px;}&:checked + span::before{background-image:url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOSIgdmlld0JveD0iMCAwIDEyIDkiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wLjE2NTM0NCA0Ljg5OTQ2QzAuMTEzMjM1IDQuODQ0OTcgMC4wNzE3MzQ2IDQuNzgxMTUgMC4wNDI5ODg3IDQuNzExM0MtMC4wMTQzMjk2IDQuNTU1NjQgLTAuMDE0MzI5NiA0LjM4NDQ5IDAuMDQyOTg4NyA0LjIyODg0QzAuMDcxMTU0OSA0LjE1ODY4IDAuMTEyNzIzIDQuMDk0NzUgMC4xNjUzNDQgNC4wNDA2OEwxLjAzMzgyIDMuMjAzNkMxLjA4NDkzIDMuMTQzNCAxLjE0ODkgMy4wOTU1NyAxLjIyMDk2IDMuMDYzNjlDMS4yOTAzMiAzLjAzMjEzIDEuMzY1NTQgMy4wMTU2OSAxLjQ0MTY3IDMuMDE1NDRDMS41MjQxOCAzLjAxMzgzIDEuNjA2MDUgMy4wMzAyOSAxLjY4MTU5IDMuMDYzNjlDMS43NTYyNiAzLjA5NzA3IDEuODIzODYgMy4xNDQ1NyAxLjg4MDcxIDMuMjAzNkw0LjUwMDU1IDUuODQyNjhMMTAuMTI0MSAwLjE4ODIwNUMxMC4xNzk0IDAuMTI5NTQ0IDEwLjI0NTQgMC4wODIwNTQyIDEwLjMxODQgMC4wNDgyOTA4QzEwLjM5NDEgMC4wMTU0NjYxIDEwLjQ3NTkgLTAuMDAwOTcyMDU3IDEwLjU1ODMgNC40NDIyOGUtMDVDMTAuNjM1NyAwLjAwMDQ3NTMxOCAxMC43MTIxIDAuMDE3NDc5NSAxMC43ODI0IDAuMDQ5OTI0MkMxMC44NTI3IDAuMDgyMzY4OSAxMC45MTU0IDAuMTI5NTA5IDEwLjk2NjIgMC4xODgyMDVMMTEuODM0NyAxLjAzNzM0QzExLjg4NzMgMS4wOTE0MiAxMS45Mjg4IDEuMTU1MzQgMTEuOTU3IDEuMjI1NUMxMi4wMTQzIDEuMzgxMTYgMTIuMDE0MyAxLjU1MjMxIDExLjk1NyAxLjcwNzk2QzExLjkyODMgMS43Nzc4MSAxMS44ODY4IDEuODQxNjMgMTEuODM0NyAxLjg5NjEzTDQuOTIyOCA4LjgwOTgyQzQuODcxMjkgOC44NzAyMSA0LjgwNzQ3IDguOTE4NzUgNC43MzU2NiA4Ljk1MjE1QzQuNTgyMDIgOS4wMTU5NSA0LjQwOTQ5IDkuMDE1OTUgNC4yNTU4NCA4Ljk1MjE1QzQuMTg0MDQgOC45MTg3NSA0LjEyMDIyIDguODcwMjEgNC4wNjg3MSA4LjgwOTgyTDAuMTY1MzQ0IDQuODk5NDZaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K');background-repeat:no-repeat;background-size:10px 10px;background-position:center center;border-color:transparent;background-color:",c/* .colorTokens.icon.brand */.I6.icon.brand,";border-radius:",c/* .borderRadius["4"] */.Vq["4"],";",n&&(0,s/* .css */.AH)(ob(),c/* .colorTokens.icon.disable["default"] */.I6.icon.disable["default"]),"}",r&&(0,s/* .css */.AH)(oy(),c/* .colorTokens.brand.blue */.I6.brand.blue,c/* .colorTokens.stroke.white */.I6.stroke.white)," ",n&&(0,s/* .css */.AH)(o_(),c/* .colorTokens.stroke.disable */.I6.stroke.disable),"    &:focus-visible{& + span{border-radius:",c/* .borderRadius["2"] */.Vq["2"],";outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}}")}};/* export default */const ok=ow;// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/usePaginatedTable.ts
var oA=function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.limit,r=t===void 0?nJ/* .ITEMS_PER_PAGE */.re:t;var n=(0,_._)((0,h.useState)({page:1,sortProperty:"",sortDirection:undefined,filter:{}}),2),i=n[0],o=n[1];var a=i;var s=r*Math.max(0,a.page-1);var l=(0,h.useCallback)(e=>{o(t=>(0,d._)({},t,e))},[o]);var c=e=>l({page:e});var u=(0,h.useCallback)(e=>l({page:1,filter:e}),[l]);var f=e=>{var t={};if(e!==a.sortProperty){t={sortDirection:"asc",sortProperty:e}}else{t={sortDirection:a.sortDirection==="asc"?"desc":"asc",sortProperty:e}}l(t)};return{pageInfo:a,onPageChange:c,onColumnSort:f,offset:s,itemsPerPage:r,onFilterItems:u}};// CONCATENATED MODULE: ./assets/src/js/v3/shared/molecules/Paginator.tsx
var oY=e=>{var t=e.currentPage,r=e.onPageChange,n=e.totalItems,i=e.itemsPerPage;var o=Math.max(Math.ceil(n/i),1);var s=(0,_._)((0,h.useState)(""),2),l=s[0],c=s[1];(0,h.useEffect)(()=>{c(t.toString())},[t]);var d=e=>{if(e<1||e>o){return}r(e)};return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:oT.wrapper,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:oT.pageStatus,children:[(0,p.__)("Page","tutor"),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:/*#__PURE__*/(0,a/* .jsx */.Y)("input",{type:"text",css:oT.paginationInput,value:l,onChange:e=>{var t=e.currentTarget.value;var n=t.replace(/[^0-9]/g,"");var i=Number(n);if(i>0&&i<=o){c(n);r(i)}else if(!n){c(n)}},autoComplete:"off"})}),(0,p.__)("of","tutor")," ",/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:o})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:oT.pageController,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",css:oT.paginationButton,onClick:()=>d(t-1),disabled:t===1,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:!nJ/* .isRTL */.V8?"chevronLeft":"chevronRight",width:32,height:32})}),/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",css:oT.paginationButton,onClick:()=>d(t+1),disabled:t===o,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:!nJ/* .isRTL */.V8?"chevronRight":"chevronLeft",width:32,height:32})})]})]})};/* export default */const oI=oY;var oT={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;justify-content:end;align-items:center;flex-wrap:wrap;gap:",c/* .spacing["8"] */.YK["8"],";height:36px;"),pageStatus:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),"    color:",c/* .colorTokens.text.title */.I6.text.title,";min-width:100px;"),paginationInput:/*#__PURE__*/(0,s/* .css */.AH)("outline:0;border:1px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";margin:0 ",c/* .spacing["8"] */.YK["8"],";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";padding:8px 12px;width:72px;&::-webkit-outer-spin-button,&::-webkit-inner-spin-button{-webkit-appearance:none;margin:",c/* .spacing["0"] */.YK["0"],";}&[type='number']{-moz-appearance:textfield;}"),pageController:/*#__PURE__*/(0,s/* .css */.AH)("gap:",c/* .spacing["8"] */.YK["8"],";display:flex;justify-content:center;align-items:center;height:100%;"),paginationButton:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";background:",c/* .colorTokens.background.white */.I6.background.white,";color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";height:32px;width:32px;display:grid;place-items:center;transition:background-color 0.2s ease-in-out,color 0.3s ease-in-out;svg{color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";}&:hover{background:",c/* .colorTokens.background["default"] */.I6.background["default"],";& > svg{color:",c/* .colorTokens.icon.brand */.I6.icon.brand,";}}&:disabled{background:",c/* .colorTokens.background.white */.I6.background.white,";& > svg{color:",c/* .colorTokens.icon.disable["default"] */.I6.icon.disable["default"],";}}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Skeleton.tsx
function oD(){var e=(0,v._)(["\n      border-radius: ",";\n    "]);oD=function t(){return e};return e}function oM(){var e=(0,v._)(["\n          background: linear-gradient(89.17deg, #fef4ff 0.2%, #f9d3ff 50.09%, #fef4ff 96.31%);\n        "]);oM=function t(){return e};return e}function oC(){var e=(0,v._)(["\n      :after {\n        content: '';\n        background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.05), transparent);\n        position: absolute;\n        transform: translateX(-100%);\n        inset: 0;\n        ","\n\n        animation: ","s linear 0.5s infinite normal none running ",";\n      }\n    "]);oC=function t(){return e};return e}var oO=/*#__PURE__*/(0,h.forwardRef)((e,t)=>{var r=e.width,n=r===void 0?"100%":r,i=e.height,o=i===void 0?16:i,s=e.animation,l=s===void 0?false:s,c=e.isMagicAi,d=c===void 0?false:c,u=e.isRound,f=u===void 0?false:u,p=e.animationDuration,v=p===void 0?1.6:p,h=e.className;return/*#__PURE__*/(0,a/* .jsx */.Y)("span",{ref:t,css:oS.skeleton(n,o,l,d,f,v),className:h})});/* export default */const oE=oO;var oH={wave:/*#__PURE__*/(0,s/* .keyframes */.i7)("0%{transform:translateX(-100%);}50%{transform:translateX(0%);}100%{transform:translateX(100%);}")};var oS={skeleton:(e,t,r,n,i,o)=>/*#__PURE__*/(0,s/* .css */.AH)("display:block;width:",(0,nu/* .isNumber */.Et)(e)?"".concat(e,"px"):e,";height:",(0,nu/* .isNumber */.Et)(t)?"".concat(t,"px"):t,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";background-color:",!n?"rgba(0, 0, 0, 0.11)":c/* .colorTokens.background.magicAi.skeleton */.I6.background.magicAi.skeleton,";position:relative;-webkit-mask-image:-webkit-radial-gradient(center,white,black);overflow:hidden;",i&&(0,s/* .css */.AH)(oD(),c/* .borderRadius.circle */.Vq.circle)," ",r&&(0,s/* .css */.AH)(oC(),n&&(0,s/* .css */.AH)(oM()),o,oH.wave))};// CONCATENATED MODULE: ./assets/src/js/v3/shared/molecules/Table.tsx
function oF(){var e=(0,v._)(["\n      border: 1px solid ",";\n      border-radius: ",";\n    "]);oF=function t(){return e};return e}function oL(){var e=(0,v._)(["\n      border-bottom: 1px solid ",";\n    "]);oL=function t(){return e};return e}function oN(){var e=(0,v._)(["\n      &:nth-of-type(even) {\n        background-color: ",";\n      }\n    "]);oN=function t(){return e};return e}function oW(){var e=(0,v._)(["\n        background-color: ",";\n      "]);oW=function t(){return e};return e}function oP(){var e=(0,v._)(["\n        background-color: ",";\n      "]);oP=function t(){return e};return e}function oR(){var e=(0,v._)(["\n        :last-of-type {\n          border-bottom: none;\n        }\n      "]);oR=function t(){return e};return e}var oK={bodyRowSelected:c/* .colorTokens.background.active */.I6.background.active,bodyRowHover:c/* .colorTokens.background.hover */.I6.background.hover};var oj=e=>{var t=e.columns,r=e.data,n=e.entireHeader,i=n===void 0?null:n,o=e.headerHeight,l=o===void 0?60:o,c=e.noHeader,d=c===void 0?false:c,u=e.isStriped,f=u===void 0?false:u,p=e.isRounded,v=p===void 0?false:p,h=e.stripedBySelectedIndex,m=h===void 0?[]:h,g=e.colors,b=g===void 0?{}:g,_=e.isBordered,w=_===void 0?true:_,x=e.loading,k=x===void 0?false:x,A=e.itemsPerPage,Y=A===void 0?1:A,I=e.querySortProperties,T=e.querySortDirections,D=T===void 0?{}:T,M=e.onSortClick,C=e.renderInLastRow,O=e.rowStyle,E=e.sortIcons,H=E===void 0?{asc:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"sortAsc",height:16,width:16}),desc:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"sortDesc",height:16,width:16})}:E;var S=(e,r)=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("tr",{css:[oz.tableRow({isBordered:w,isStriped:f}),oz.bodyTr({colors:b,isSelected:m.includes(e),isRounded:v}),O],children:t.map((e,t)=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("td",{css:[oz.td,{width:e.width}],children:r(e)},t)})},e)};var F=e=>{var t=null;var r=e.sortProperty;if(!r){return e.Header}if(I===null||I===void 0?void 0:I.includes(r)){if((D===null||D===void 0?void 0:D[r])==="asc"){t=H.asc}else{t=H.desc}}return/*#__PURE__*/(0,a/* .jsxs */.FD)("button",{type:"button",css:oz.headerWithIcon,onClick:()=>M===null||M===void 0?void 0:M(r),children:[e.Header,t&&t]})};var L=()=>{if(i){return/*#__PURE__*/(0,a/* .jsx */.Y)("th",{css:oz.th,colSpan:t.length,children:i})}return t.map((e,t)=>{if(e.Header!==null){return/*#__PURE__*/(0,a/* .jsx */.Y)("th",{css:[oz.th,e.css,{width:e.width}],colSpan:e.headerColSpan,children:F(e)},t)}})};var N=()=>{if(k){return(0,ng/* .range */.y1)(Y).map(e=>S(e,()=>/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,height:20,width:"".concat((0,ng/* .getRandom */.G0)(40,80),"%")})))}if(!r.length){return/*#__PURE__*/(0,a/* .jsx */.Y)("tr",{css:oz.tableRow({isBordered:false,isStriped:false}),children:/*#__PURE__*/(0,a/* .jsx */.Y)("td",{colSpan:t.length,css:[oz.td,/*#__PURE__*/(0,s/* .css */.AH)("text-align:center;")],children:"No Data!"})})}var e=r.map((e,t)=>{return S(t,r=>{return"Cell"in r?r.Cell(e,t):r.accessor(e,t)})});if(C){C=/*#__PURE__*/(0,a/* .jsx */.Y)("tr",{children:/*#__PURE__*/(0,a/* .jsx */.Y)("td",{css:oz.td,children:C})},e.length);e.push(C)}return e};return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:oz.tableContainer({isRounded:v}),children:/*#__PURE__*/(0,a/* .jsxs */.FD)("table",{css:oz.table,children:[!d&&/*#__PURE__*/(0,a/* .jsx */.Y)("thead",{children:/*#__PURE__*/(0,a/* .jsx */.Y)("tr",{css:[oz.tableRow({isBordered:w,isStriped:f}),{height:l}],children:L()})}),/*#__PURE__*/(0,a/* .jsx */.Y)("tbody",{children:N()})]})})};/* export default */const oB=oj;var oz={tableContainer:e=>{var t=e.isRounded;return/*#__PURE__*/(0,s/* .css */.AH)("display:block;width:100%;overflow-x:auto;",t&&(0,s/* .css */.AH)(oF(),c/* .colorTokens.stroke.divider */.I6.stroke.divider,c/* .borderRadius["6"] */.Vq["6"]))},headerWithIcon:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",g/* .typography.body */.I.body(),";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";display:flex;gap:",c/* .spacing["8"] */.YK["8"],";align-items:center;svg{color:",c/* .colorTokens.text.primary */.I6.text.primary,";}"),table:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;border-collapse:collapse;border:none;"),tableRow:e=>{var t=e.isBordered,r=e.isStriped;return/*#__PURE__*/(0,s/* .css */.AH)(t&&(0,s/* .css */.AH)(oL(),c/* .colorTokens.stroke.divider */.I6.stroke.divider)," ",r&&(0,s/* .css */.AH)(oN(),c/* .colorTokens.background.active */.I6.background.active))},th:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";background-color:",c/* .colorTokens.background.white */.I6.background.white,";color:",c/* .colorTokens.text.primary */.I6.text.primary,";padding:0 ",c/* .spacing["16"] */.YK["16"],";border:none;"),bodyTr:e=>{var t=e.colors,r=e.isSelected,n=e.isRounded;var i=t.bodyRowDefault,o=t.bodyRowSelectedHover,a=t.bodyRowHover,l=a===void 0?oK.bodyRowHover:a,c=t.bodyRowSelected,d=c===void 0?oK.bodyRowSelected:c;return/*#__PURE__*/(0,s/* .css */.AH)(i&&(0,s/* .css */.AH)(oW(),i),"      &:hover{background-color:",r&&o?o:l,";}",r&&(0,s/* .css */.AH)(oP(),d)," ",n&&(0,s/* .css */.AH)(oR()))},td:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";padding:",c/* .spacing["16"] */.YK["16"],";border:none;")};// EXTERNAL MODULE: ./assets/src/js/v3/entries/coupon-details/services/coupon.ts
var oV=r(4847);// CONCATENATED MODULE: ./assets/src/js/v3/public/images/course-placeholder.png
const oU=r.p+"js/images/course-placeholder-3ae4bdaf.png";// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/useDebounce.ts
var oG=function e(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:300;var r=(0,_._)((0,h.useState)(e),2),n=r[0],i=r[1];(0,h.useEffect)(()=>{var r=setTimeout(()=>{i(e)},t);return()=>{clearTimeout(r)}},[e,t]);return n};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/modals/CourseListModal/SearchField.tsx
var oq=e=>{var t=e.onFilterItems;var r=(0,ov/* .useFormWithGlobalError */.p)({defaultValues:{search:""}});var n=oG(r.watch("search"));(0,h.useEffect)(()=>{t((0,d._)({},n.length>0&&{search:n}))},[t,n]);return/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:r.control,name:"search",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(n$,(0,u._)((0,d._)({},e),{content:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"search",width:24,height:24}),placeholder:(0,p.__)("Search...","tutor"),showVerticalBar:false}))})};/* export default */const oQ=oq;// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/modals/CourseListModal/CategoryListTable.tsx
var o$=e=>{var t=e.form;var r,n,i;var o,s;var l=(r=t.watch("categories"))!==null&&r!==void 0?r:[];var c=oA(),d=c.pageInfo,u=c.onPageChange,f=c.itemsPerPage,v=c.offset,h=c.onFilterItems;var m=(0,oV/* .useAppliesToQuery */.nA)({applies_to:"specific_category",offset:v,limit:f,filter:d.filter});var g=(n=(o=m.data)===null||o===void 0?void 0:o.results)!==null&&n!==void 0?n:[];function b(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:false;var r=l.map(e=>e.id);var n=g.map(e=>e.id);if(e){var i=g.filter(e=>!r.includes(e.id));t.setValue("categories",[...l,...i]);return}var o=l.filter(e=>!n.includes(e.id));t.setValue("categories",o)}function y(){return g.every(e=>l.map(e=>e.id).includes(e.id))}var _=[{Header:((s=m.data)===null||s===void 0?void 0:s.results.length)?/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:b,checked:m.isLoading||m.isRefetching?false:y(),label:(0,p.__)("Category","tutor")}):(0,p.__)("Category","tutor"),Cell:e=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:oX.checkboxWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:()=>{var r=l.filter(t=>t.id!==e.id);var n=(r===null||r===void 0?void 0:r.length)===l.length;if(n){t.setValue("categories",[...r,e])}else{t.setValue("categories",r)}},checked:l.map(e=>e.id).includes(e.id)}),/*#__PURE__*/(0,a/* .jsx */.Y)("img",{src:e.image||oU,css:oX.thumbnail,alt:(0,p.__)("course item","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:oX.courseItem,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{children:e.title}),/*#__PURE__*/(0,a/* .jsx */.Y)("p",{children:"".concat(e.total_courses," ").concat((0,p.__)("Courses","tutor"))})]})]})},width:"720px"}];if(m.isLoading){return/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* .LoadingSection */.YE,{})}if(!m.data){return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:oX.errorMessage,children:(0,p.__)("Something went wrong","tutor")})}return/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:oX.tableActions,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oQ,{onFilterItems:h})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:oX.tableWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oB,{columns:_,data:(i=m.data.results)!==null&&i!==void 0?i:[],itemsPerPage:f,loading:m.isFetching||m.isRefetching})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:oX.paginatorWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oI,{currentPage:d.page,onPageChange:u,totalItems:m.data.total_items,itemsPerPage:f})})]})};/* export default */const oZ=o$;var oX={tableActions:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["20"] */.YK["20"],";"),tableWrapper:/*#__PURE__*/(0,s/* .css */.AH)("max-height:calc(100vh - 350px);overflow:auto;"),paginatorWrapper:/*#__PURE__*/(0,s/* .css */.AH)("margin:",c/* .spacing["20"] */.YK["20"]," ",c/* .spacing["16"] */.YK["16"],";"),checkboxWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",c/* .spacing["12"] */.YK["12"],";"),courseItem:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";margin-left:",c/* .spacing["4"] */.YK["4"],";"),thumbnail:/*#__PURE__*/(0,s/* .css */.AH)("width:48px;height:48px;border-radius:",c/* .borderRadius["4"] */.Vq["4"],";"),errorMessage:/*#__PURE__*/(0,s/* .css */.AH)("height:100px;display:flex;align-items:center;justify-content:center;")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/modals/CourseListModal/CourseListTable.tsx
var oJ=e=>{var t=e.type,r=e.form;var n,i;var o,s;var l=r.watch(t)||[];var c=oA(),d=c.pageInfo,u=c.onPageChange,f=c.itemsPerPage,v=c.offset,h=c.onFilterItems;var m=(0,oV/* .useAppliesToQuery */.nA)({applies_to:t==="courses"?"specific_courses":"specific_bundles",offset:v,limit:f,filter:d.filter});var g=(n=(o=m.data)===null||o===void 0?void 0:o.results)!==null&&n!==void 0?n:[];function b(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:false;var n=l.map(e=>e.id);var i=g.map(e=>e.id);if(e){var o=g.filter(e=>!n.includes(e.id));r.setValue(t,[...l,...o]);return}var a=l.filter(e=>!i.includes(e.id));r.setValue(t,a)}function y(){return g.every(e=>l.map(e=>e.id).includes(e.id))}var _=[{Header:((s=m.data)===null||s===void 0?void 0:s.results.length)?/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:b,checked:m.isLoading||m.isRefetching?false:y(),label:t==="courses"?(0,p.__)("Courses","tutor"):(0,p.__)("Bundles","tutor"),labelCss:o1.checkboxLabel}):"#",Cell:e=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:o1.checkboxWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:()=>{var n=l.filter(t=>t.id!==e.id);var i=(n===null||n===void 0?void 0:n.length)===l.length;if(i){r.setValue(t,[...n,e])}else{r.setValue(t,n)}},checked:l.map(e=>e.id).includes(e.id)}),/*#__PURE__*/(0,a/* .jsx */.Y)("img",{src:e.image||oU,css:o1.thumbnail,alt:(0,p.__)("course item","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:o1.courseItem,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{children:e.title}),/*#__PURE__*/(0,a/* .jsx */.Y)("p",{children:e.author})]})]})}},{Header:(0,p.__)("Price","tutor"),Cell:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:o1.price,children:e.plan_start_price?/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:o1.startingFrom,children:/* translators: %s is the starting price of the plan */(0,p.sprintf)((0,p.__)("Starting from %s","tutor"),e.plan_start_price)}):/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:e.sale_price?e.sale_price:e.regular_price}),e.sale_price&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:o1.discountPrice,children:e.regular_price})]})})}}];if(m.isLoading){return/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* .LoadingSection */.YE,{})}if(!m.data){return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:o1.errorMessage,children:(0,p.__)("Something went wrong","tutor")})}return/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:o1.tableActions,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oQ,{onFilterItems:h})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:o1.tableWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oB,{columns:_,data:(i=m.data.results)!==null&&i!==void 0?i:[],itemsPerPage:f,loading:m.isFetching||m.isRefetching})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:o1.paginatorWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oI,{currentPage:d.page,onPageChange:u,totalItems:m.data.total_items,itemsPerPage:f})})]})};/* export default */const o0=oJ;var o1={tableActions:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["20"] */.YK["20"],";"),tableWrapper:/*#__PURE__*/(0,s/* .css */.AH)("max-height:calc(100vh - 350px);overflow:auto;"),paginatorWrapper:/*#__PURE__*/(0,s/* .css */.AH)("margin:",c/* .spacing["20"] */.YK["20"]," ",c/* .spacing["16"] */.YK["16"],";"),checkboxWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",c/* .spacing["12"] */.YK["12"],";"),courseItem:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";margin-left:",c/* .spacing["4"] */.YK["4"],";"),thumbnail:/*#__PURE__*/(0,s/* .css */.AH)("width:48px;height:48px;border-radius:",c/* .borderRadius["4"] */.Vq["4"],";object-fit:cover;object-position:center;"),checkboxLabel:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";"),price:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["4"] */.YK["4"],";justify-content:end;"),discountPrice:/*#__PURE__*/(0,s/* .css */.AH)("text-decoration:line-through;color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";"),errorMessage:/*#__PURE__*/(0,s/* .css */.AH)("height:100px;display:flex;align-items:center;justify-content:center;"),startingFrom:/*#__PURE__*/(0,s/* .css */.AH)("color:",c/* .colorTokens.text.hints */.I6.text.hints,";")};// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useQuery.js
var o2=r(37586);// EXTERNAL MODULE: ./assets/src/js/v3/shared/atoms/Toast.tsx
var o6=r(40925);// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/api.ts
var o4=r(77239);// EXTERNAL MODULE: ./assets/core/ts/utils/endpoints.ts
var o5=r(94812);// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/subscription.ts
var o3=/* unused pure expression or super */null&&[3,6,9,12];var o8={untilCancelled:(0,p.__)("Until cancelled","tutor"),noRenewal:(0,p.__)("No Renewal","tutor")};var o7={id:"0",payment_type:"recurring",plan_type:"course",assign_id:"0",plan_name:"",plan_order:"0",recurring_value:"1",recurring_interval:"month",is_featured:false,is_enabled:true,regular_price:"0",sale_price:"0",sale_price_from_date:"",sale_price_from_time:"",sale_price_to_date:"",sale_price_to_time:"",recurring_limit:(0,p.__)("Until cancelled","tutor"),do_not_provide_certificate:false,enrollment_fee:"0",trial_value:"1",trial_interval:"day",charge_enrollment_fee:false,enable_free_trial:false,offer_sale_price:false,schedule_sale_price:false};var o9=e=>{var t,r,n,i,o,a,s,l,c,d,u;var f=()=>{if(e.recurring_limit==="0"){return o8.untilCancelled}if(e.recurring_limit==="-1"){return o8.noRenewal}return e.recurring_limit||""};return{id:e.id,payment_type:(t=e.payment_type)!==null&&t!==void 0?t:"recurring",plan_type:(r=e.plan_type)!==null&&r!==void 0?r:"course",assign_id:e.assign_id,plan_name:(n=e.plan_name)!==null&&n!==void 0?n:"",plan_order:(i=e.plan_order)!==null&&i!==void 0?i:"0",recurring_value:(o=e.recurring_value)!==null&&o!==void 0?o:"0",recurring_interval:(a=e.recurring_interval)!==null&&a!==void 0?a:"month",is_featured:!!Number(e.is_featured),is_enabled:!!Number(e.is_enabled),regular_price:(s=e.regular_price)!==null&&s!==void 0?s:"0",recurring_limit:f(),enrollment_fee:(l=e.enrollment_fee)!==null&&l!==void 0?l:"0",trial_value:(c=e.trial_value)!==null&&c!==void 0?c:"0",trial_interval:(d=e.trial_interval)!==null&&d!==void 0?d:"day",sale_price:(u=e.sale_price)!==null&&u!==void 0?u:"0",charge_enrollment_fee:!!Number(e.enrollment_fee),enable_free_trial:!!Number(e.trial_value),offer_sale_price:!!Number(e.sale_price),schedule_sale_price:!!e.sale_price_from,do_not_provide_certificate:!Number(e.provide_certificate),sale_price_from_date:e.sale_price_from?format(convertGMTtoLocalDate(e.sale_price_from),DateFormats.yearMonthDay):"",sale_price_from_time:e.sale_price_from?format(convertGMTtoLocalDate(e.sale_price_from),DateFormats.hoursMinutes):"",sale_price_to_date:e.sale_price_to?format(convertGMTtoLocalDate(e.sale_price_to),DateFormats.yearMonthDay):"",sale_price_to_time:e.sale_price_to?format(convertGMTtoLocalDate(e.sale_price_to),DateFormats.hoursMinutes):""}};var ae=e=>{var t=()=>{if(e.recurring_limit===o8.untilCancelled){return"0"}if(e.recurring_limit===o8.noRenewal){return"-1"}return e.recurring_limit};return _object_spread_props(_object_spread(_object_spread_props(_object_spread(_object_spread_props(_object_spread(_object_spread_props(_object_spread({},e.id&&String(e.id)!=="0"&&{id:e.id}),{payment_type:e.payment_type,plan_type:e.plan_type,assign_id:e.assign_id,plan_name:e.plan_name}),e.id&&String(e.id)==="0"&&{plan_order:e.plan_order},e.payment_type==="recurring"&&{recurring_value:e.recurring_value,recurring_interval:e.recurring_interval}),{regular_price:e.regular_price,recurring_limit:t(),is_featured:e.is_featured?"1":"0",is_enabled:e.is_enabled?"1":"0"}),e.charge_enrollment_fee&&{enrollment_fee:e.enrollment_fee},e.enable_free_trial&&{trial_value:e.trial_value,trial_interval:e.trial_interval}),{sale_price:e.offer_sale_price?e.sale_price:"0"}),e.schedule_sale_price&&{sale_price_from:convertToGMT(new Date("".concat(e.sale_price_from_date," ").concat(e.sale_price_from_time))),sale_price_to:convertToGMT(new Date("".concat(e.sale_price_to_date," ").concat(e.sale_price_to_time)))}),{provide_certificate:e.do_not_provide_certificate?"0":"1"})};var at=e=>{return wpAjaxInstance.post(endpoints.GET_SUBSCRIPTIONS_LIST,{object_id:e})};var ar=e=>{return useQuery({queryKey:["SubscriptionsList",e],queryFn:()=>at(e).then(e=>e.data)})};var an=(e,t)=>{return wpAjaxInstance.post(endpoints.SAVE_SUBSCRIPTION,_object_spread({object_id:e},t.id&&{id:t.id},t))};var ai=e=>{var t=useQueryClient();var r=useToast().showToast;return useMutation({mutationFn:t=>an(e,t),onSuccess:n=>{if(n.status_code===200||n.status_code===201){r({message:n.message,type:"success"});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:e=>{r({type:"danger",message:convertToErrorMessage(e)})}})};var ao=(e,t)=>{return wpAjaxInstance.post(endpoints.DELETE_SUBSCRIPTION,{object_id:e,id:t})};var aa=e=>{var t=useQueryClient();var r=useToast().showToast;return useMutation({mutationFn:t=>ao(e,t),onSuccess:(n,i)=>{if(n.status_code===200){r({message:n.message,type:"success"});t.setQueryData(["SubscriptionsList",e],e=>{return e.filter(e=>e.id!==String(i))})}},onError:e=>{r({type:"danger",message:convertToErrorMessage(e)})}})};var as=(e,t)=>{return wpAjaxInstance.post(endpoints.DUPLICATE_SUBSCRIPTION,{object_id:e,id:t})};var al=e=>{var t=useQueryClient();var r=useToast().showToast;return useMutation({mutationFn:t=>as(e,t),onSuccess:n=>{if(n.data){r({message:n.message,type:"success"});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:e=>{r({type:"danger",message:convertToErrorMessage(e)})}})};var ac=(e,t)=>{return wpAjaxInstance.post(endpoints.SORT_SUBSCRIPTION,{object_id:e,plan_ids:t})};var ad=e=>{var t=useQueryClient();var r=useToast().showToast;return useMutation({mutationFn:t=>ac(e,t),onSuccess:(r,n)=>{if(r.status_code===200){t.setQueryData(["SubscriptionsList",e],e=>{var t=n.map(e=>String(e));return e.sort((e,r)=>t.indexOf(e.id)-t.indexOf(r.id))});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}},onError:n=>{r({type:"danger",message:convertToErrorMessage(n)});t.invalidateQueries({queryKey:["SubscriptionsList",e]})}})};var au=()=>{return o4/* .wpAjaxInstance.get */.b.get(o5/* ["default"].GET_MEMBERSHIP_PLANS */.A.GET_MEMBERSHIP_PLANS).then(e=>e.data)};var af=()=>{return(0,o2/* .useQuery */.I)({queryKey:["MembershipPlans"],queryFn:au})};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/modals/CourseListModal/MembershipPlanListTable.tsx
var ap=e=>{var t=e.form;var r=(0,h.useMemo)(()=>t.watch("membershipPlans")||[],[t]);var n=af();var i=(0,_._)((0,h.useState)(""),2),o=i[0],s=i[1];var l=(0,h.useMemo)(()=>{if(!n.data)return[];var e=n.data.filter(e=>e.is_enabled==="1");if(!o){return e}return e.filter(e=>e.plan_name.toLowerCase().includes(o.toLowerCase()))},[n.data,o]);var c=(0,h.useCallback)(e=>{s(e.search||"")},[]);var d=(0,h.useCallback)(function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:false;var n=r.map(e=>e.id);var i=l.map(e=>e.id);if(e){var o=l.filter(e=>!n.includes(e.id));t.setValue("membershipPlans",[...r,...o]);return}var a=r.filter(e=>!i.includes(e.id));t.setValue("membershipPlans",a)},[t,l,r]);function u(){return l.every(e=>r.map(e=>e.id).includes(e.id))}var f=[{Header:l.length?/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:d,checked:n.isLoading||n.isRefetching?false:u(),label:(0,p.__)("Membership Plans","tutor"),labelCss:ah.checkboxLabel}):"#",Cell:e=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:ah.title,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(ok,{onChange:()=>{var n=r.filter(t=>t.id!==e.id);var i=(n===null||n===void 0?void 0:n.length)===r.length;if(i){t.setValue("membershipPlans",[...n,e])}else{t.setValue("membershipPlans",n)}},checked:r.map(e=>e.id).includes(e.id)}),/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"crownOutlined",width:32,height:32}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[e.plan_name,/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:e.is_featured==="1",children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"starFill",width:16,height:16})})]})]})}},{Header:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ah.tablePriceLabel,children:(0,p.__)("Price","tutor")}),Cell:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ah.priceWrapper,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:ah.price,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:i6(Number(e.sale_price)||Number(e.regular_price))}),Number(e.sale_price)>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:ah.discountPrice,children:i6(Number(e.regular_price))}),"/",/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:ah.recurringInterval,children:(0,ng/* .formatSubscriptionRepeatUnit */.u5)({unit:e.recurring_interval,value:Number(e.recurring_value)})})]})})}}];if(n.isLoading){return/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* .LoadingSection */.YE,{})}if(!n.data){return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ah.errorMessage,children:(0,p.__)("Something went wrong","tutor")})}return/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ah.tableActions,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oQ,{onFilterItems:c})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:ah.tableWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(oB,{columns:f,data:l,loading:n.isFetching})})]})};/* export default */const av=ap;var ah={tableLabel:/*#__PURE__*/(0,s/* .css */.AH)("text-align:left;"),tablePriceLabel:/*#__PURE__*/(0,s/* .css */.AH)("text-align:right;"),tableActions:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["20"] */.YK["20"],";"),tableWrapper:/*#__PURE__*/(0,s/* .css */.AH)("max-height:calc(100vh - 350px);overflow:auto;"),checkboxLabel:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body(),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";"),title:/*#__PURE__*/(0,s/* .css */.AH)("height:48px;",g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";",nh/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",c/* .spacing["8"] */.YK["8"],";svg{flex-shrink:0;color:",c/* .colorTokens.icon.hints */.I6.icon.hints,";}div{",nh/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";svg{color:",c/* .colorTokens.icon.brand */.I6.icon.brand,";}}"),priceWrapper:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex(),";align-items:center;justify-content:flex-end;height:48px;text-align:right;"),price:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";display:flex;gap:",c/* .spacing["2"] */.YK["2"],";justify-content:end;"),discountPrice:/*#__PURE__*/(0,s/* .css */.AH)("text-decoration:line-through;color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";"),recurringInterval:/*#__PURE__*/(0,s/* .css */.AH)("text-transform:capitalize;color:",c/* .colorTokens.text.hints */.I6.text.hints,";"),errorMessage:/*#__PURE__*/(0,s/* .css */.AH)("height:100px;display:flex;align-items:center;justify-content:center;")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/modals/CourseListModal/index.tsx
function am(e){var t=e.title,r=e.closeModal,n=e.actions,i=e.form,o=e.type;var s=(0,ov/* .useFormWithGlobalError */.p)({defaultValues:i.getValues()});var l={courses:/*#__PURE__*/(0,a/* .jsx */.Y)(o0,{form:s,type:"courses"}),bundles:/*#__PURE__*/(0,a/* .jsx */.Y)(o0,{form:s,type:"bundles"}),categories:/*#__PURE__*/(0,a/* .jsx */.Y)(oZ,{form:s}),membershipPlans:/*#__PURE__*/(0,a/* .jsx */.Y)(av,{form:s})};function c(){i.setValue(o,s.getValues(o));r({action:"CONFIRM"})}return/*#__PURE__*/(0,a/* .jsxs */.FD)(of,{onClose:()=>r({action:"CLOSE"}),title:t,actions:n,maxWidth:720,children:[l[o],/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:ab.footer,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{size:"small",variant:"text",onClick:()=>r({action:"CLOSE"}),children:(0,p.__)("Cancel","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{type:"submit",size:"small",variant:"primary",onClick:c,children:(0,p.__)("Add","tutor")})]})]})}/* export default */const ag=am;var ab={footer:/*#__PURE__*/(0,s/* .css */.AH)("box-shadow:0px 1px 0px 0px #e4e5e7 inset;height:56px;display:flex;align-items:center;justify-content:end;gap:",c/* .spacing["16"] */.YK["16"],";padding-inline:",c/* .spacing["16"] */.YK["16"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/CouponDiscount.tsx
var ay=!!nd/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var a_=ay&&(0,ng/* .isAddonEnabled */.GR)(nJ/* .Addons.COURSE_BUNDLE */.oW.COURSE_BUNDLE);var aw=ay&&(0,ng/* .isAddonEnabled */.GR)(nJ/* .Addons.SUBSCRIPTION */.oW.SUBSCRIPTION);var ax=[{label:(0,p.__)("Percentage","tutor"),value:"percentage"},{label:(0,p.__)("Fixed Amount","tutor"),value:"flat"}];var ak=[{label:(0,p.__)("All courses","tutor"),value:"all_courses"},...a_?[{label:(0,p.__)("All bundles","tutor"),value:"all_bundles"},{label:(0,p.__)("All courses and bundles","tutor"),value:"all_courses_and_bundles"}]:[],...aw?[{label:(0,p.__)("All membership plans","tutor"),value:"all_membership_plans"}]:[],{label:(0,p.__)("Specific courses","tutor"),value:"specific_courses"},...a_?[{label:(0,p.__)("Specific bundles","tutor"),value:"specific_bundles"}]:[],{label:(0,p.__)("Specific category","tutor"),value:"specific_category"},...aw?[{label:(0,p.__)("Specific membership plans","tutor"),value:"specific_membership_plans"}]:[]];function aA(){var e,t,r,n;var i;var o=(0,f/* .useFormContext */.xW)();var s=nd/* .tutorConfig.tutor_currency */.P.tutor_currency;var l=(0,n2/* .useModal */.h)().showModal;var c=o.watch("applies_to");var v=o.watch("discount_type");var h=(e=o.watch("courses"))!==null&&e!==void 0?e:[];var m=(t=o.watch("bundles"))!==null&&t!==void 0?t:[];var g=(r=o.watch("categories"))!==null&&r!==void 0?r:[];var _=(n=o.watch("membershipPlans"))!==null&&n!==void 0?n:[];var w={specific_courses:"courses",specific_bundles:"bundles",specific_category:"categories",specific_membership_plans:"membershipPlans"};function x(e,t){if(e==="courses"){o.setValue(e,h===null||h===void 0?void 0:h.filter(e=>e.id!==t))}if(e==="bundles"){o.setValue(e,m===null||m===void 0?void 0:m.filter(e=>e.id!==t))}if(e==="categories"){o.setValue(e,g===null||g===void 0?void 0:g.filter(e=>e.id!==t))}if(e==="membershipPlans"){o.setValue(e,_===null||_===void 0?void 0:_.filter(e=>e.id!==t))}}return/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{bordered:true,css:aT.discountWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.couponWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(no,{children:(0,p.__)("Discount","tutor")})}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aT.discountTypeWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"discount_type",control:o.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{label:(0,p.__)("Discount Type","tutor"),options:ax}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"discount_amount",control:o.control,rules:i8(),render:e=>{var t;return/*#__PURE__*/(0,a/* .jsx */.Y)(n$,(0,u._)((0,d._)({},e),{type:"number",label:(0,p.__)("Discount Value","tutor"),placeholder:"0",content:v==="flat"?(t=s===null||s===void 0?void 0:s.symbol)!==null&&t!==void 0?t:"$":"%",contentCss:nh/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle}))}})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"applies_to",control:o.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{label:(0,p.__)("Applies to","tutor"),options:ak}))}),c==="specific_courses"&&h.length>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedWrapper,children:h===null||h===void 0?void 0:h.map(e=>/*#__PURE__*/(0,a/* .jsx */.Y)(aI,{type:"courses",image:e.image,title:e.title,subTitle:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.price,children:e.plan_start_price?/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aT.startingFrom,children:(0,p.sprintf)((0,p.__)("Starting from %s","tutor"),e.plan_start_price)}):/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:e.sale_price?e.sale_price:e.regular_price}),e.sale_price&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aT.discountPrice,children:e.regular_price})]})}),handleDeleteClick:()=>x("courses",e.id)},e.id))}),c==="specific_bundles"&&m.length>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedWrapper,children:m===null||m===void 0?void 0:m.map(e=>/*#__PURE__*/(0,a/* .jsx */.Y)(aI,{type:"bundles",image:e.image,title:e.title,subTitle:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aT.price,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:e.sale_price?e.sale_price:e.regular_price}),e.sale_price&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aT.discountPrice,children:e.regular_price})]}),handleDeleteClick:()=>x("bundles",e.id)},e.id))}),c==="specific_category"&&g.length>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedWrapper,children:g===null||g===void 0?void 0:g.map(e=>/*#__PURE__*/(0,a/* .jsx */.Y)(aI,{type:"categories",image:e.image,title:e.title,subTitle:"".concat(e.total_courses," ").concat((0,p.__)("Courses","tutor")),handleDeleteClick:()=>x("categories",e.id)},e.id))}),c==="specific_membership_plans"&&_.length>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedWrapper,children:(i=o.watch("membershipPlans"))===null||i===void 0?void 0:i.map(e=>/*#__PURE__*/(0,a/* .jsx */.Y)(aI,{type:"membershipPlans",title:e.plan_name,subTitle:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aT.price,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:i6(Number(e.sale_price)||Number(e.regular_price))}),Number(e.sale_price)>0&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aT.discountPrice,children:i6(Number(e.regular_price))}),"/",/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aT.recurringInterval,children:(0,ng/* .formatSubscriptionRepeatUnit */.u5)({unit:e.recurring_interval,value:Number(e.recurring_value)})})]}),handleDeleteClick:()=>x("membershipPlans",e.id)},e.id))}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:["specific_courses","specific_bundles","specific_category","specific_membership_plans"].includes(c),children:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"tertiary",isOutlined:true,buttonCss:aT.addCoursesButton,icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"plusSquareBrand",width:24,height:25}),onClick:()=>{l({component:ag,props:{title:(0,p.__)("Select items","tutor"),type:w[c],form:o},closeOnOutsideClick:true})},children:(0,p.__)("Add Items","tutor")})})]})}/* export default */const aY=aA;function aI(e){var t=e.type,r=e.image,n=e.title,i=e.subTitle,o=e.handleDeleteClick;return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aT.selectedItem,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedThumb,children:t!=="membershipPlans"?/*#__PURE__*/(0,a/* .jsx */.Y)("img",{src:r||oU,css:aT.thumbnail,alt:"course item"}):/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"crownOutlined",width:32,height:32})}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aT.selectedContent,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedTitle,children:(0,ng/* .decodeHtmlEntities */.jT)(n)}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aT.selectedSubTitle,children:i})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{children:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"text",onClick:o,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"delete",width:24,height:24})})})]})}var aT={discountWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),discountTypeWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["20"] */.YK["20"],";"),couponWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";"),addCoursesButton:/*#__PURE__*/(0,s/* .css */.AH)("width:fit-content;color:",c/* .colorTokens.text.brand */.I6.text.brand,";svg{color:",c/* .colorTokens.text.brand */.I6.text.brand,";}"),price:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["4"] */.YK["4"],";"),discountPrice:/*#__PURE__*/(0,s/* .css */.AH)("text-decoration:line-through;"),selectedWrapper:/*#__PURE__*/(0,s/* .css */.AH)("border:1px solid ",c/* .colorTokens.stroke.divider */.I6.stroke.divider,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";"),selectedItem:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["12"] */.YK["12"],";display:flex;align-items:center;gap:",c/* .spacing["16"] */.YK["16"],";&:not(:last-child){border-bottom:1px solid ",c/* .colorTokens.stroke.divider */.I6.stroke.divider,";}"),selectedContent:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;"),selectedTitle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";margin-bottom:",c/* .spacing["4"] */.YK["4"],";"),selectedSubTitle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";"),selectedThumb:/*#__PURE__*/(0,s/* .css */.AH)("height:48px;color:",c/* .colorTokens.icon.hints */.I6.icon.hints,";",nh/* .styleUtils.flexCenter */.x.flexCenter(),";flex-shrink:0;"),thumbnail:/*#__PURE__*/(0,s/* .css */.AH)("width:56px;height:48px;object-fit:cover;border-radius:",c/* .borderRadius["4"] */.Vq["4"],";"),startingFrom:/*#__PURE__*/(0,s/* .css */.AH)("color:",c/* .colorTokens.text.hints */.I6.text.hints,";"),recurringInterval:/*#__PURE__*/(0,s/* .css */.AH)("text-transform:capitalize;color:",c/* .colorTokens.text.hints */.I6.text.hints,";")};// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js
var aD=r(90929);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_async_to_generator.js
var aM=r(17190);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_array_with_holes.js
var aC=r(5070);// CONCATENATED MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_iterable_to_array.js
function aO(e){if(typeof Symbol!=="undefined"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null){return Array.from(e)}}// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_non_iterable_rest.js
var aE=r(5663);// EXTERNAL MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_unsupported_iterable_to_array.js
var aH=r(57686);// CONCATENATED MODULE: ./node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/esm/_to_array.js
function aS(e){return(0,aC._)(e)||aO(e)||(0,aH._)(e)||(0,aE._)()}// EXTERNAL MODULE: ./assets/src/js/v3/shared/utils/create-variation.ts
var aF=r(78931);// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/MagicButton.tsx
var aL=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=[e,t],n=aS(r),i=n[0],o=n.slice(1),s=i.className,l=i.variant,c=i.size,f=i.children,p=i.type,v=p===void 0?"button":p,h=i.disabled,m=h===void 0?false:h,g=i.roundedFull,b=g===void 0?true:g,y=i.loading,w=(0,nc._)(i,["className","variant","size","children","type","disabled","roundedFull","loading"]),x=(0,_._)(o,1),k=x[0];return/*#__PURE__*/(0,a/* .jsx */.Y)("button",(0,u._)((0,d._)({type:v,ref:k,css:aP({variant:l,size:c,rounded:b?"true":"false"}),className:s,disabled:m},w),{children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:aW.buttonSpan,children:y?/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* ["default"] */.Ay,{size:24}):f})}))});/* export default */const aN=aL;var aW={buttonSpan:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.flexCenter */.x.flexCenter(),";z-index:",c/* .zIndex.positive */.fE.positive,";"),base:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",g/* .typography.small */.I.small("medium"),";display:flex;gap:",c/* .spacing["4"] */.YK["4"],";width:100%;justify-content:center;align-items:center;white-space:nowrap;position:relative;overflow:hidden;transition:box-shadow 0.5s ease;&:focus-visible{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}&:disabled{cursor:not-allowed;background:",c/* .colorTokens.action.primary.disable */.I6.action.primary.disable,";pointer-events:none;color:",c/* .colorTokens.text.disable */.I6.text.disable,";border-color:",c/* .colorTokens.stroke.disable */.I6.stroke.disable,";}"),default:e=>/*#__PURE__*/(0,s/* .css */.AH)("background:",!e?c/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1:c/* .colorTokens.ai.gradient_1_rtl */.I6.ai.gradient_1_rtl,";color:",c/* .colorTokens.text.white */.I6.text.white,";&::before{content:'';position:absolute;inset:0;background:",!e?c/* .colorTokens.ai.gradient_2 */.I6.ai.gradient_2:c/* .colorTokens.ai.gradient_2_rtl */.I6.ai.gradient_2_rtl,";opacity:0;transition:opacity 0.5s ease;}&:hover::before{opacity:1;}"),secondary:/*#__PURE__*/(0,s/* .css */.AH)("background-color:",c/* .colorTokens.action.secondary["default"] */.I6.action.secondary["default"],";color:",c/* .colorTokens.text.brand */.I6.text.brand,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";&:hover{background-color:",c/* .colorTokens.action.secondary.hover */.I6.action.secondary.hover,";}"),outline:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;&::before{content:'';position:absolute;inset:0;background:",c/* .colorTokens.ai.gradient_1 */.I6.ai.gradient_1,";color:",c/* .colorTokens.text.primary */.I6.text.primary,";border:1px solid transparent;-webkit-mask:linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;}&:hover{&::before{background:",c/* .colorTokens.ai.gradient_2 */.I6.ai.gradient_2,";}}"),primaryOutline:/*#__PURE__*/(0,s/* .css */.AH)("border:1px solid ",c/* .colorTokens.brand.blue */.I6.brand.blue,";color:",c/* .colorTokens.brand.blue */.I6.brand.blue,";&:hover{background-color:",c/* .colorTokens.brand.blue */.I6.brand.blue,";color:",c/* .colorTokens.text.white */.I6.text.white,";}"),primary:/*#__PURE__*/(0,s/* .css */.AH)("background-color:",c/* .colorTokens.brand.blue */.I6.brand.blue,";color:",c/* .colorTokens.text.white */.I6.text.white,";"),ghost:/*#__PURE__*/(0,s/* .css */.AH)("background-color:transparent;color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";border-radius:",c/* .borderRadius["4"] */.Vq["4"],";&:hover{color:",c/* .colorTokens.text.primary */.I6.text.primary,";}"),plain:/*#__PURE__*/(0,s/* .css */.AH)("span{background:",!nJ/* .isRTL */.V8?c/* .colorTokens.text.ai.gradient */.I6.text.ai.gradient:c/* .colorTokens.ai.gradient_1_rtl */.I6.ai.gradient_1_rtl,";background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;&:hover{background:",!nJ/* .isRTL */.V8?c/* .colorTokens.ai.gradient_2 */.I6.ai.gradient_2:c/* .colorTokens.ai.gradient_2_rtl */.I6.ai.gradient_2_rtl,";background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;}}"),size:{default:/*#__PURE__*/(0,s/* .css */.AH)("height:32px;padding-inline:",c/* .spacing["12"] */.YK["12"],";padding-block:",c/* .spacing["4"] */.YK["4"],";"),sm:/*#__PURE__*/(0,s/* .css */.AH)("height:24px;padding-inline:",c/* .spacing["10"] */.YK["10"],";"),icon:/*#__PURE__*/(0,s/* .css */.AH)("width:32px;height:32px;")},rounded:{true:/*#__PURE__*/(0,s/* .css */.AH)("border-radius:",c/* .borderRadius["54"] */.Vq["54"],";&::before{border-radius:",c/* .borderRadius["54"] */.Vq["54"],";}"),false:/*#__PURE__*/(0,s/* .css */.AH)("border-radius:",c/* .borderRadius["4"] */.Vq["4"],";&::before{border-radius:",c/* .borderRadius["4"] */.Vq["4"],";}")}};var aP=(0,aF/* .createVariation */.s)({variants:{variant:{default:aW.default(nJ/* .isRTL */.V8),primary:aW.primary,secondary:aW.secondary,outline:aW.outline,primary_outline:aW.primaryOutline,ghost:aW.ghost,plain:aW.plain},size:{default:aW.size.default,sm:aW.size.sm,icon:aW.size.icon},rounded:{true:aW.rounded.true,false:aW.rounded.false}},defaultVariants:{variant:"default",size:"default",rounded:"true"}},aW.base);// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormTextareaInput.tsx
function aR(){var e=(0,v._)(["\n        resize: vertical;\n      "]);aR=function t(){return e};return e}var aK=6;var aj=e=>{var t=e.label,r=e.rows,n=r===void 0?aK:r,i=e.columns,o=e.maxLimit,s=e.field,l=e.fieldState,c=e.disabled,f=e.readOnly,p=e.loading,v=e.placeholder,m=e.helpText,g=e.onChange,b=e.onKeyDown,y=e.isHidden,_=e.enableResize,w=_===void 0?true:_,x=e.isSecondary,k=x===void 0?false:x,A=e.isMagicAi,Y=A===void 0?false:A,I=e.inputCss,T=e.maxHeight,D=e.autoResize,M=D===void 0?false:D;var C;var O=(C=s.value)!==null&&C!==void 0?C:"";var E=(0,h.useRef)(null);var H=undefined;if(o){H={maxLimit:o,inputCharacter:O.toString().length}}var S=()=>{if(E.current){if(T){E.current.style.maxHeight="".concat(T,"px")}E.current.style.height="auto";E.current.style.height="".concat(E.current.scrollHeight,"px")}};(0,h.useLayoutEffect)(()=>{if(M){S()}// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:t,field:s,fieldState:l,disabled:c,readOnly:f,loading:p,placeholder:v,helpText:m,isHidden:y,characterCount:H,isSecondary:k,isMagicAi:Y,children:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)(a/* .Fragment */.FK,{children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:az.container(w,I),children:/*#__PURE__*/(0,a/* .jsx */.Y)("textarea",(0,u._)((0,d._)({},s,e),{ref:e=>{s.ref(e);// @ts-ignore
E.current=e;// this is not ideal but it is the only way to set ref to the input element
},style:{maxHeight:T?"".concat(T,"px"):"none"},className:"tutor-input-field",value:O,onChange:e=>{var t=e.target.value;if(o&&t.trim().length>o){return}s.onChange(t);if(g){g(t)}if(M){S()}},onKeyDown:e=>{b===null||b===void 0?void 0:b(e.key)},autoComplete:"off",rows:n,cols:i}))})})}})};/* export default */const aB=nv(aj);var az={container:function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:false,t=arguments.length>1?arguments[1]:void 0;return/*#__PURE__*/(0,s/* .css */.AH)("position:relative;display:flex;textarea{",g/* .typography.body */.I.body(),";height:auto;padding:",c/* .spacing["8"] */.YK["8"]," ",c/* .spacing["12"] */.YK["12"],";resize:none;",nh/* .styleUtils.overflowYAuto */.x.overflowYAuto,";&.tutor-input-field{",t,";}",e&&(0,s/* .css */.AH)(aR()),"}")}};// CONCATENATED MODULE: ./assets/src/js/v3/shared/controls/For.tsx
var aV=e=>{var t=e.each,r=e.children,n=e.fallback,i=n===void 0?null:n;if(t.length===0){return i}return t.map((e,t)=>{return r(e,t)})};/* export default */const aU=aV;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/magic-ai-content/OptionList.tsx
var aG=e=>{var t=e.options,r=e.onChange;return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:aq.wrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(aU,{each:t,children:(e,t)=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",onClick:()=>r(e.value),css:aq.item,children:e.label},t)}})})};var aq={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;padding-block:",c/* .spacing["8"] */.YK["8"],";max-height:400px;overflow-y:auto;"),item:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",g/* .typography.caption */.I.caption(),";width:100%;padding:",c/* .spacing["4"] */.YK["4"]," ",c/* .spacing["16"] */.YK["16"],";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";display:flex;align-items:center;&:hover{background-color:",c/* .colorTokens.background.hover */.I6.background.hover,";color:",c/* .colorTokens.text.title */.I6.text.title,";}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/config/magic-ai.ts
var aQ=[{label:"English",value:"english"},{label:"简体中文",value:"simplified-chinese"},{label:"繁體中文",value:"traditional-chinese"},{label:"Español",value:"spanish"},{label:"Français",value:"french"},{label:"日本語",value:"japanese"},{label:"Deutsch",value:"german"},{label:"Português",value:"portuguese"},{label:"العربية",value:"arabic"},{label:"Русский",value:"russian"},{label:"Italiano",value:"italian"},{label:"한국어",value:"korean"},{label:"हिन्दी",value:"hindi"},{label:"Nederlands",value:"dutch"},{label:"Polski",value:"polish"},{label:"አማርኛ",value:"amharic"},{label:"Български",value:"bulgarian"},{label:"বাংলা",value:"bengali"},{label:"Čeština",value:"czech"},{label:"Dansk",value:"danish"},{label:"Ελληνικά",value:"greek"},{label:"Eesti",value:"estonian"},{label:"فارسی",value:"persian"},{label:"Filipino",value:"filipino"},{label:"Hrvatski",value:"croatian"},{label:"Magyar",value:"hungarian"},{label:"Bahasa Indonesia",value:"indonesian"},{label:"Lietuvių",value:"lithuanian"},{label:"Latviešu",value:"latvian"},{label:"Melayu",value:"malay"},{label:"Norsk",value:"norwegian"},{label:"Română",value:"romanian"},{label:"Slovenčina",value:"slovak"},{label:"Slovenščina",value:"slovenian"},{label:"Српски",value:"serbian"},{label:"Svenska",value:"swedish"},{label:"ภาษาไทย",value:"thai"},{label:"Türkçe",value:"turkish"},{label:"Українська",value:"ukrainian"},{label:"اردو",value:"urdu"},{label:"Tiếng Việt",value:"vietnamese"}];var a$=[{label:(0,p.__)("Formal","tutor"),value:"formal"},{label:(0,p.__)("Casual","tutor"),value:"casual"},{label:(0,p.__)("Professional","tutor"),value:"professional"},{label:(0,p.__)("Enthusiastic","tutor"),value:"enthusiastic"},{label:(0,p.__)("Informational","tutor"),value:"informational"},{label:(0,p.__)("Funny","tutor"),value:"funny"}];var aZ=[{label:(0,p.__)("Title","tutor"),value:"title"},{label:(0,p.__)("Essay","tutor"),value:"essay"},{label:(0,p.__)("Paragraph","tutor"),value:"paragraph"},{label:(0,p.__)("Outline","tutor"),value:"outline"}];// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/magic-ai-content/PromptControls.tsx
var aX=e=>{var t=e.form;return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:aJ.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:t.control,name:"characters",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{isMagicAi:true,label:(0,p.__)("Character Limit","tutor"),type:"number"}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:t.control,name:"language",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{isMagicAi:true,label:(0,p.__)("Language","tutor"),options:aQ}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:t.control,name:"tone",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{isMagicAi:true,options:a$,label:(0,p.__)("Tone","tutor")}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:t.control,name:"format",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{isMagicAi:true,label:(0,p.__)("Format","tutor"),options:aZ}))})]})};var aJ={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:grid;grid-template-columns:repeat(2,1fr);gap:",c/* .spacing["16"] */.YK["16"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/magic-ai-content/SkeletonLoader.tsx
var a0=()=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:a2.container,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:a2.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"20%",height:"12px"}),/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"100%",height:"12px"}),/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"100%",height:"12px"}),/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"40%",height:"12px"})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:a2.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"80%",height:"12px"}),/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"100%",height:"12px"}),/*#__PURE__*/(0,a/* .jsx */.Y)(oE,{animation:true,isMagicAi:true,width:"80%",height:"12px"})]})]})};/* export default */const a1=a0;var a2={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["8"] */.YK["8"],";"),container:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["32"] */.YK["32"],";")};// EXTERNAL MODULE: ./node_modules/.pnpm/@tanstack+react-query@5.62.15_react@18.3.1/node_modules/@tanstack/react-query/build/modern/useMutation.js
var a6=r(32047);// CONCATENATED MODULE: ./assets/src/js/v3/shared/services/magic-ai.ts
var a4=e=>{return wpAjaxInstance.post(endpoints.GENERATE_AI_IMAGE,e)};var a5=()=>{return useMutation({mutationFn:a4})};var a3=e=>{return wpAjaxInstance.post(endpoints.MAGIC_FILL_AI_IMAGE,e).then(e=>{var t,r;var n=(r=e.data)===null||r===void 0?void 0:(t=r.data)===null||t===void 0?void 0:t[0];var i=n===null||n===void 0?void 0:n.b64_json;var o=n===null||n===void 0?void 0:n.url;var a=Boolean(i&&i!=="data:image/png;base64,"&&i.trim()!=="");var s=a?i:o!==null&&o!==void 0?o:"";if(s&&!s.startsWith("data:")&&!s.startsWith("http://")&&!s.startsWith("https://")){s="data:image/png;base64,".concat(s)}return s})};var a8=()=>{var e=useToast().showToast;return useMutation({mutationFn:a3,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var a7=e=>{return o4/* .wpAjaxInstance.post */.b.post(o5/* ["default"].MAGIC_TEXT_GENERATION */.A.MAGIC_TEXT_GENERATION,e)};var a9=()=>{var e=(0,o6/* .useToast */.d)().showToast;return(0,a6/* .useMutation */.n)({mutationFn:a7,onError:t=>{e({type:"danger",message:(0,ng/* .convertToErrorMessage */.EL)(t)})}})};var se=e=>{return o4/* .wpAjaxInstance.post */.b.post(o5/* ["default"].MAGIC_AI_MODIFY_CONTENT */.A.MAGIC_AI_MODIFY_CONTENT,e)};var st=()=>{var e=(0,o6/* .useToast */.d)().showToast;return(0,a6/* .useMutation */.n)({mutationFn:se,onError:t=>{e({type:"danger",message:(0,ng/* .convertToErrorMessage */.EL)(t)})}})};var sr=e=>{return wpAjaxInstance.post(endpoints.USE_AI_GENERATED_IMAGE,e)};var sn=()=>{var e=useToast().showToast;return useMutation({mutationFn:sr,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var si=e=>{return wpAjaxInstance.post(endpoints.GENERATE_COURSE_CONTENT,e,{signal:e.signal})};var so=e=>{var t=useToast().showToast;return useMutation({mutationKey:["GenerateCourseContent",e],mutationFn:si,onError:e=>{t({type:"danger",message:convertToErrorMessage(e)})}})};var sa=e=>{return wpAjaxInstance.post(endpoints.GENERATE_COURSE_CONTENT,e,{signal:e.signal})};var ss=()=>{var e=useToast().showToast;return useMutation({mutationFn:sa,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var sl=e=>{return wpAjaxInstance.post(endpoints.GENERATE_COURSE_TOPIC_CONTENT,e,{signal:e.signal})};var sc=()=>{var e=useToast().showToast;return useMutation({mutationFn:sl,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var sd=e=>{return wpAjaxInstance.post(endpoints.SAVE_AI_GENERATED_COURSE_CONTENT,e)};var su=()=>{var e=useToast().showToast;var t=useQueryClient();return useMutation({mutationFn:sd,onSuccess(){t.invalidateQueries({queryKey:["CourseDetails"]})},onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var sf=e=>{return wpAjaxInstance.post(endpoints.GENERATE_QUIZ_QUESTIONS,e,{signal:e.signal})};var sp=()=>{var e=useToast().showToast;return useMutation({mutationFn:sf,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var sv=e=>{return wpAjaxInstance.post(endpoints.GENERATE_AI_QUIZ_QUESTIONS,e,{signal:e.signal})};var sh=()=>{var e=useToast().showToast;return useMutation({mutationFn:sv,onError:t=>{e({type:"danger",message:convertToErrorMessage(t)})}})};var sm=e=>{return o4/* .wpAjaxInstance.post */.b.post(o5/* ["default"].OPEN_AI_SAVE_SETTINGS */.A.OPEN_AI_SAVE_SETTINGS,(0,d._)({},e))};var sg=()=>{var e=(0,o6/* .useToast */.d)().showToast;return(0,a6/* .useMutation */.n)({mutationFn:sm,onSuccess:t=>{e({type:"success",message:t.message})},onError:t=>{e({type:"danger",message:(0,ng/* .convertToErrorMessage */.EL)(t)})}})};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/modals/AITextModal.tsx
var sb=[(0,p.__)("Mastering Digital Marketing: A Complete Guide","tutor"),(0,p.__)("The Ultimate Photoshop Course for Beginners","tutor"),(0,p.__)("Python Programming: From Zero to Hero","tutor"),(0,p.__)("Creative Writing Essentials: Unlock Your Storytelling Potential","tutor"),(0,p.__)("The Complete Guide to Web Development with React","tutor"),(0,p.__)("Master Public Speaking: Deliver Powerful Presentations","tutor"),(0,p.__)("Excel for Business: From Basics to Advanced Analytics","tutor"),(0,p.__)("Fitness Fundamentals: Build Strength and Confidence","tutor"),(0,p.__)("Photography Made Simple: Capture Stunning Shots","tutor"),(0,p.__)("Financial Freedom: Learn the Basics of Investing","tutor")];var sy=e=>{var t=e.title,r=e.icon,n=e.closeModal,i=e.field,o=e.format,l=o===void 0?"essay":o,v=e.characters,m=v===void 0?250:v,g=e.is_html,w=g===void 0?false:g,x=e.fieldLabel,k=x===void 0?"":x,A=e.fieldPlaceholder,Y=A===void 0?"":A;var I=(0,ov/* .useFormWithGlobalError */.p)({defaultValues:{prompt:"",characters:m,language:"english",tone:"formal",format:l}});var T=a9();var D=st();var M=(0,_._)((0,h.useState)([]),2),C=M[0],O=M[1];var E=(0,_._)((0,h.useState)(0),2),H=E[0],S=E[1];var F=(0,_._)((0,h.useState)(false),2),L=F[0],N=F[1];var W=(0,_._)((0,h.useState)(null),2),P=W[0],R=W[1];var K=(0,h.useRef)(null);var j=(0,h.useRef)(null);var B=(0,h.useMemo)(()=>{return C[H]},[C,H]);var z=I.watch("prompt");function V(e){O(t=>[e,...t]);S(0)}function U(e,t){return(0,aM._)(function*(){if(C.length===0){return}var r=C[H];if(e==="translation"&&!!t){var n=yield D.mutateAsync({type:"translation",content:r,language:t,is_html:w});if(n.data){V(n.data)}return}if(e==="change_tone"&&!!t){var i=yield D.mutateAsync({type:"change_tone",content:r,tone:t,is_html:w});if(i.data){V(i.data)}return}var o=yield D.mutateAsync({type:e,content:r,is_html:w});if(o.data){V(o.data)}})()}(0,h.useEffect)(()=>{I.setFocus("prompt");// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);return/*#__PURE__*/(0,a/* .jsx */.Y)(of,{onClose:n,title:t,icon:r,maxWidth:524,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("form",{onSubmit:I.handleSubmit(e=>(0,aM._)(function*(){var t=yield T.mutateAsync((0,u._)((0,d._)({},e),{is_html:w}));if(t.data){V(t.data)}})()),children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sw.container,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sw.fieldsWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:I.control,name:"prompt",render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(aB,(0,u._)((0,d._)({},e),{label:k||(0,p.__)("Craft Your Course Description","tutor"),placeholder:Y||(0,p.__)("Provide a brief overview of your course topic, target audience, and key takeaways","tutor"),rows:4,isMagicAi:true}))}),/*#__PURE__*/(0,a/* .jsxs */.FD)("button",{type:"button",css:sw.inspireButton,onClick:()=>{var e=sb.length;var t=Math.floor(Math.random()*e);I.reset((0,u._)((0,d._)({},I.getValues()),{prompt:sb[t]}))},children:[/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"bulbLine"}),(0,p.__)("Inspire Me","tutor")]})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:!T.isPending&&!D.isPending,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(a1,{}),children:/*#__PURE__*/(0,a/* .jsxs */.FD)(b/* ["default"] */.A,{when:C.length>0,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(aX,{form:I}),children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sw.actionBar,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sw.navigation,children:/*#__PURE__*/(0,a/* .jsxs */.FD)(b/* ["default"] */.A,{when:C.length>1,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"text",onClick:()=>S(e=>Math.max(0,e-1)),disabled:H===0,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:!nJ/* .isRTL */.V8?"chevronLeft":"chevronRight",width:20,height:20})}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sw.pageInfo,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:H+1})," / ",C.length]}),/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"text",onClick:()=>S(e=>Math.min(C.length-1,e+1)),disabled:H===C.length-1,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:!nJ/* .isRTL */.V8?"chevronRight":"chevronLeft",width:20,height:20})})]})}),/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{variant:"text",onClick:()=>(0,aM._)(function*(){if(C.length===0){return}var e=C[H];yield(0,ng/* .copyToClipboard */.lW)(e);N(true);setTimeout(()=>{N(false)},1500)})(),children:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:L,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"copy",width:20,height:20}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"checkFilled",width:20,height:20,style:/*#__PURE__*/(0,s/* .css */.AH)("color:",c/* .colorTokens.text.success */.I6.text.success," !important;")})})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sw.content,dangerouslySetInnerHTML:{__html:B}})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sw.otherActions,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",roundedFull:false,onClick:()=>U("rephrase"),children:(0,p.__)("Rephrase","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",roundedFull:false,onClick:()=>U("make_shorter"),children:(0,p.__)("Make Shorter","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)(aN,{variant:"outline",roundedFull:false,ref:K,onClick:()=>R("tone"),children:[(0,p.__)("Change Tone","tutor"),/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"chevronDown",width:16,height:16})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)(aN,{variant:"outline",roundedFull:false,ref:j,onClick:()=>R("translate"),children:[(0,p.__)("Translate to","tutor"),/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"chevronDown",width:16,height:16})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",roundedFull:false,onClick:()=>U("write_as_bullets"),children:(0,p.__)("Write as Bullets","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",roundedFull:false,onClick:()=>U("make_longer"),children:(0,p.__)("Make Longer","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",roundedFull:false,onClick:()=>U("simplify_language"),children:(0,p.__)("Simplify Language","tutor")})]})]})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(iI,{isOpen:P==="tone",triggerRef:K,arrow:true,closePopover:()=>R(null),maxWidth:"160px",animationType:r6/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,a/* .jsx */.Y)(aG,{options:a$,onChange:e=>(0,aM._)(function*(){R(null);yield U("change_tone",e)})()})}),/*#__PURE__*/(0,a/* .jsx */.Y)(iI,{isOpen:P==="translate",triggerRef:j,closePopover:()=>R(null),maxWidth:"160px",animationType:r6/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,a/* .jsx */.Y)(aG,{options:aQ,onChange:e=>(0,aM._)(function*(){R(null);yield U("translation",e)})()})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sw.footer,children:/*#__PURE__*/(0,a/* .jsxs */.FD)(b/* ["default"] */.A,{when:C.length>0,fallback:/*#__PURE__*/(0,a/* .jsxs */.FD)(aN,{type:"submit",disabled:T.isPending||!z||D.isPending,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"magicWand",width:24,height:24}),(0,p.__)("Generate Now","tutor")]}),children:[/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"outline",type:"submit",disabled:T.isPending||!z||D.isPending,children:(0,p.__)("Generate Again","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(aN,{variant:"primary",disabled:T.isPending||C.length===0||D.isPending,onClick:()=>{i.onChange(C[H]);n()},children:(0,p.__)("Use This","tutor")})]})})]})})};/* export default */const s_=sy;var sw={container:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["20"] */.YK["20"],";display:flex;flex-direction:column;gap:",c/* .spacing["16"] */.YK["16"],";"),fieldsWrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;textarea{padding-bottom:",c/* .spacing["40"] */.YK["40"]," !important;}"),footer:/*#__PURE__*/(0,s/* .css */.AH)("padding:",c/* .spacing["12"] */.YK["12"]," ",c/* .spacing["16"] */.YK["16"],";display:flex;align-items:center;justify-content:end;gap:",c/* .spacing["10"] */.YK["10"],";box-shadow:0px 1px 0px 0px #e4e5e7 inset;button{width:fit-content;}"),pageInfo:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";& > span{font-weight:",c/* .fontWeight.medium */.Wy.medium,";color:",c/* .colorTokens.text.primary */.I6.text.primary,";}"),inspireButton:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",g/* .typography.small */.I.small(),";position:absolute;height:28px;bottom:",c/* .spacing["12"] */.YK["12"],";left:",c/* .spacing["12"] */.YK["12"],";border:1px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";border-radius:",c/* .borderRadius["4"] */.Vq["4"],";display:flex;align-items:center;gap:",c/* .spacing["4"] */.YK["4"],";color:",c/* .colorTokens.text.brand */.I6.text.brand,";padding-inline:",c/* .spacing["12"] */.YK["12"],";background-color:",c/* .colorTokens.background.white */.I6.background.white,";&:hover{background-color:",c/* .colorTokens.background.brand */.I6.background.brand,";color:",c/* .colorTokens.text.white */.I6.text.white,";}&:focus-visible{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}&:disabled{background-color:",c/* .colorTokens.background.disable */.I6.background.disable,";color:",c/* .colorTokens.text.disable */.I6.text.disable,";}"),navigation:/*#__PURE__*/(0,s/* .css */.AH)("margin-left:-",c/* .spacing["8"] */.YK["8"],";display:flex;align-items:center;"),content:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";height:180px;overflow-y:auto;background-color:",c/* .colorTokens.background.magicAi["default"] */.I6.background.magicAi["default"],";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";padding:",c/* .spacing["6"] */.YK["6"]," ",c/* .spacing["12"] */.YK["12"],";color:",c/* .colorTokens.text.magicAi */.I6.text.magicAi,";"),actionBar:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;"),otherActions:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["10"] */.YK["10"],";flex-wrap:wrap;& > button{width:fit-content;}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/modals/ProIdentifierModal.tsx
var sx={title:/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[(0,p.__)("Upgrade to Tutor LMS Pro today and experience the power of ","tutor"),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:nh/* .styleUtils.aiGradientText */.x.aiGradientText,children:(0,p.__)("AI Studio","tutor")})]}),message:(0,p.__)("Upgrade your plan to access the AI feature","tutor"),featuresTitle:(0,p.__)("Don’t miss out on this game-changing feature!","tutor"),features:[(0,p.__)("Generate a complete course outline in seconds!","tutor"),(0,p.__)("Let the AI Studio create Quizzes on your behalf and give your brain a well-deserved break.","tutor"),(0,p.__)("Generate images, customize backgrounds, and even remove unwanted objects with ease.","tutor"),(0,p.__)("Say goodbye to typos and grammar errors with AI-powered copy editing.","tutor")],footer:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{onClick:()=>window.open(nd/* ["default"].TUTOR_PRICING_PAGE */.A.TUTOR_PRICING_PAGE,"_blank","noopener"),icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"crown",width:24,height:24}),children:(0,p.__)("Get Tutor LMS Pro","tutor")})};var sk=e=>{var t=e.title,r=t===void 0?sx.title:t,n=e.message,i=n===void 0?sx.message:n,o=e.featuresTitle,s=o===void 0?sx.featuresTitle:o,l=e.features,c=l===void 0?sx.features:l,d=e.closeModal,u=e.image,f=e.image2x,v=e.footer,h=v===void 0?sx.footer:v;return/*#__PURE__*/(0,a/* .jsx */.Y)(of,{onClose:d,entireHeader:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:sY.message,children:i}),maxWidth:496,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sY.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:r,children:/*#__PURE__*/(0,a/* .jsx */.Y)("h4",{css:sY.title,children:r})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:u,children:/*#__PURE__*/(0,a/* .jsx */.Y)("img",{css:sY.image,src:u,alt:typeof r==="string"?r:(0,p.__)("Illustration","tutor"),srcSet:f?"".concat(u," ").concat(f," 2x"):undefined})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:s,children:/*#__PURE__*/(0,a/* .jsx */.Y)("h6",{css:sY.featuresTiTle,children:s})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:c.length,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sY.features,children:/*#__PURE__*/(0,a/* .jsx */.Y)(aU,{each:c,children:(e,t)=>/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sY.feature,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"materialCheck",width:20,height:20,style:sY.checkIcon}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{children:e})]},t)})})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:h,children:h})]})})};/* export default */const sA=sk;var sY={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("padding:0 ",c/* .spacing["24"] */.YK["24"]," ",c/* .spacing["32"] */.YK["32"]," ",c/* .spacing["24"] */.YK["24"],";",nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["16"] */.YK["16"],";"),message:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";padding-left:",c/* .spacing["8"] */.YK["8"],";padding-top:",c/* .spacing["24"] */.YK["24"],";padding-bottom:",c/* .spacing["4"] */.YK["4"],";"),title:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.heading6 */.I.heading6("medium"),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";text-wrap:pretty;"),image:/*#__PURE__*/(0,s/* .css */.AH)("height:270px;width:100%;object-fit:cover;object-position:center;border-radius:",c/* .borderRadius["8"] */.Vq["8"],";"),featuresTiTle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body("medium"),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";text-wrap:pretty;"),features:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["4"] */.YK["4"],";padding-right:",c/* .spacing["48"] */.YK["48"],";"),feature:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex(),";gap:",c/* .spacing["12"] */.YK["12"],";",g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.title */.I6.text.title,";span{text-wrap:pretty;}"),checkIcon:/*#__PURE__*/(0,s/* .css */.AH)("flex-shrink:0;color:",c/* .colorTokens.text.success */.I6.text.success,";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Alert.tsx
function sI(){var e=(0,v._)(["\n      ",";\n      color: inherit;\n      text-wrap: pretty;\n    "]);sI=function t(){return e};return e}var sT={text:{warning:"#D47E00",success:"#D47E00",danger:"#f44337",info:"#2B49CA",primary:"#2B49CA"},icon:{warning:"#FAB000",success:"#FAB000",danger:"#f55e53",info:"#2B49CA",primary:"#2B49CA"},background:{warning:"#FBFAE9",success:"#FBFAE9",danger:"#fdd9d7",info:"#E4EBFC",primary:"#E4EBFC"}};var sD=e=>{var t=e.children,r=e.type,n=r===void 0?"warning":r,i=e.icon,o=e.action,s=e.wrapperCss;var l=!!o;return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:[sC.wrapper({type:n,hasAction:l}),s],children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sC.content,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:i,children:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{style:sC.icon({type:n}),name:e,height:24,width:24})}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:sC.text({hasAction:l}),children:t})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sC.action,children:o})})]})};/* export default */const sM=sD;var sC={wrapper:e=>{var t=e.type,r=e.hasAction;return/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";display:flex;align-items:",r?"center":"start",";justify-content:",r?"space-between":"flex-start",";padding:",r?"".concat(c/* .spacing["8"] */.YK["8"]):"".concat(c/* .spacing["8"] */.YK["8"]," ").concat(c/* .spacing["12"] */.YK["12"]),";width:100%;border-radius:",c/* .borderRadius.card */.Vq.card,";gap:",r?c/* .spacing["12"] */.YK["12"]:c/* .spacing["4"] */.YK["4"],";background-color:",sT.background[t],";color:",sT.text[t],";")},content:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:start;gap:",c/* .spacing["4"] */.YK["4"],";flex:1;"),text:e=>{var t=e.hasAction;return/*#__PURE__*/(0,s/* .css */.AH)(t&&(0,s/* .css */.AH)(sI(),g/* .typography.small */.I.small()))},icon:e=>{var t=e.type;return/*#__PURE__*/(0,s/* .css */.AH)("color:",sT.icon[t],";flex-shrink:0;")},action:/*#__PURE__*/(0,s/* .css */.AH)("flex-shrink:0;")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Switch.tsx
function sO(){var e=(0,v._)(["\n        width: 26px;\n        height: 16px;\n      "]);sO=function t(){return e};return e}function sE(){var e=(0,v._)(["\n          top: 2px;\n          left: 3px;\n          width: 12px;\n          height: 12px;\n        "]);sE=function t(){return e};return e}function sH(){var e=(0,v._)(["\n            left: 11px;\n          "]);sH=function t(){return e};return e}function sS(){var e=(0,v._)(["\n      right: 3px;\n    "]);sS=function t(){return e};return e}function sF(){var e=(0,v._)(["\n      left: 3px;\n    "]);sF=function t(){return e};return e}var sL={switchStyles:e=>/*#__PURE__*/(0,s/* .css */.AH)("&[data-input]{all:unset;appearance:none;border:0;width:40px;height:24px;background:",c/* .colorTokens.color.black["10"] */.I6.color.black["10"],";border-radius:12px;position:relative;display:inline-block;vertical-align:middle;cursor:pointer;transition:background-color 0.25s cubic-bezier(0.785,0.135,0.15,0.86);",e==="small"&&(0,s/* .css */.AH)(sO()),"      &::before{display:none !important;}&:focus{border:none;outline:none;box-shadow:none;}&:focus-visible{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}&:after{content:'';position:absolute;top:3px;left:",c/* .spacing["4"] */.YK["4"],";width:18px;height:18px;background:",c/* .colorTokens.background.white */.I6.background.white,";border-radius:",c/* .borderRadius.circle */.Vq.circle,";box-shadow:",c/* .shadow["switch"] */.r7["switch"],";transition:left 0.25s cubic-bezier(0.785,0.135,0.15,0.86);",e==="small"&&(0,s/* .css */.AH)(sE()),"}&:checked{background:",c/* .colorTokens.primary.main */.I6.primary.main,";&:after{left:18px;",e==="small"&&(0,s/* .css */.AH)(sH()),"}}&:disabled{pointer-events:none;filter:none;opacity:0.5;}}"),labelStyles:e=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",e?c/* .colorTokens.text.title */.I6.text.title:c/* .colorTokens.text.subdued */.I6.text.subdued,";"),wrapperStyle:e=>/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;width:fit-content;flex-direction:",e==="left"?"row":"row-reverse",";column-gap:",c/* .spacing["12"] */.YK["12"],";position:relative;"),spinner:e=>/*#__PURE__*/(0,s/* .css */.AH)("display:flex;position:absolute;top:50%;transform:translateY(-50%);",e&&(0,s/* .css */.AH)(sS())," ",!e&&(0,s/* .css */.AH)(sF()))};var sN=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.id,n=r===void 0?(0,ng/* .nanoid */.Ak)():r,i=e.name,o=e.label,s=e.value,l=e.checked,c=e.disabled,d=e.loading,u=e.onChange,f=e.labelPosition,p=f===void 0?"left":f,v=e.labelCss,h=e.size,m=h===void 0?"regular":h;var g=e=>{u===null||u===void 0?void 0:u(e.target.checked,e)};return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sL.wrapperStyle(p),children:[o&&/*#__PURE__*/(0,a/* .jsx */.Y)("label",{css:[sL.labelStyles(l||false),v],htmlFor:n,children:o}),/*#__PURE__*/(0,a/* .jsx */.Y)("input",{ref:t,value:s?String(s):undefined,type:"checkbox",name:i,id:n,checked:!!l,disabled:c,css:sL.switchStyles(m),onChange:g,"data-input":true}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:d,children:/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:sL.spinner(!!l),children:/*#__PURE__*/(0,a/* .jsx */.Y)(nm/* ["default"] */.Ay,{size:m==="small"?12:20})})})]})});/* export default */const sW=sN;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormSwitch.tsx
var sP=e=>{var t=e.field,r=e.fieldState,n=e.label,i=e.disabled,o=e.loading,s=e.labelPosition,l=s===void 0?"left":s,c=e.helpText,f=e.isHidden,p=e.labelCss,v=e.onChange;return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:n,field:t,fieldState:r,loading:o,helpText:c,isHidden:f,isInlineLabel:true,children:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sK.wrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(sW,(0,u._)((0,d._)({},t,e),{disabled:i,checked:t.value,labelCss:p,labelPosition:l,onChange:()=>{t.onChange(!t.value);v===null||v===void 0?void 0:v(!t.value)}}))})}})};/* export default */const sR=nv(sP);var sK={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;justify-content:space-between;gap:",c/* .spacing["40"] */.YK["40"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/modals/SetupOpenAiModal.tsx
function sj(){var e=(0,v._)(["\n      padding: ",";\n      padding-top: ",";\n    "]);sj=function t(){return e};return e}var sB,sz,sV,sU;var sG=((sB=nd/* .tutorConfig.settings */.P.settings)===null||sB===void 0?void 0:sB.chatgpt_enable)==="on";var sq=(sz=nd/* .tutorConfig.current_user.roles */.P.current_user.roles)===null||sz===void 0?void 0:sz.includes(nJ/* .TutorRoles.ADMINISTRATOR */.gt.ADMINISTRATOR);var sQ=!!((sV=nd/* .tutorConfig.settings */.P.settings)===null||sV===void 0?void 0:sV.is_wp_ai_supported);var s$=((sU=nd/* .tutorConfig.settings */.P.settings)===null||sU===void 0?void 0:sU.connectors_admin_url)||"options-connectors.php";var sZ=e=>{var t=e.closeModal,r=e.image,n=e.image2x,i=e.isImage;var o=(0,ov/* .useFormWithGlobalError */.p)({defaultValues:{openAIApiKey:"",enable_open_ai:sG},shouldFocusError:true});var l=sg();var v=e=>(0,aM._)(function*(){var r=yield l.mutateAsync({chatgpt_api_key:e.openAIApiKey,chatgpt_enable:e.enable_open_ai?1:0});if(r.status_code===200){t({action:"CONFIRM"});window.location.reload()}})();(0,h.useEffect)(()=>{if(!sQ){o.setFocus("openAIApiKey")}// eslint-disable-next-line react-hooks/exhaustive-deps
},[]);var m=sq?sQ?i?(0,p.__)("Configure AI Image Connector","tutor"):(0,p.__)("Configure AI Connectors","tutor"):(0,p.__)("Set OpenAI API key","tutor"):undefined;return/*#__PURE__*/(0,a/* .jsx */.Y)(of,{onClose:()=>t({action:"CLOSE"}),title:m,entireHeader:sq?undefined:/*#__PURE__*/(0,a/* .jsx */.Y)(a/* .Fragment */.FK,{children:" "}),maxWidth:560,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sJ.wrapper({isCurrentUserAdmin:sq}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:sq,fallback:/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("img",{css:sJ.image,src:r,srcSet:n?"".concat(r," 1x, ").concat(n," 2x"):"".concat(r," 1x"),alt:(0,p.__)("Connect API KEY","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sJ.message,children:(0,p.__)("API is not connected","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:sQ,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:sJ.title,children:(0,p.__)("Please, ask your Admin to connect the API with Tutor LMS Pro.","tutor")}),children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:/*#__PURE__*/(0,s/* .css */.AH)({marginTop:c/* .spacing["12"] */.YK["12"]}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(sM,{type:"warning",icon:"warning",children:i?(0,p.__)("Please ask your Admin to configure an image-capable AI connector in WordPress Settings > Connectors.","tutor"):(0,p.__)("Please ask your Admin to configure an AI connector in WordPress Settings > Connectors.","tutor")})})})]})]}),children:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:sQ,fallback:/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("form",{css:sJ.formWrapper,onSubmit:o.handleSubmit(v),children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sJ.infoText,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{dangerouslySetInnerHTML:{/* translators: %1$s and %2$s are opening and closing anchor tags for the "OpenAI User settings" link */__html:(0,p.sprintf)((0,p.__)("Find your Secret API key in your %1$sOpenAI User settings%2$s and paste it here to connect OpenAI with your Tutor LMS website.","tutor"),'<a href="'.concat(nd/* ["default"].CHATGPT_PLATFORM_URL */.A.CHATGPT_PLATFORM_URL,'" target="_blank" rel="noopener noreferrer">'),"</a>")}}),/*#__PURE__*/(0,a/* .jsx */.Y)(sM,{type:"info",icon:"warning",children:(0,p.__)("The page will reload after submission. Make sure to save the course information.","tutor")})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"openAIApiKey",control:o.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{type:"password",isPassword:true,label:(0,p.__)("OpenAI API key","tutor"),placeholder:(0,p.__)("Enter your OpenAI API key","tutor")}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"enable_open_ai",control:o.control,render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(sR,(0,u._)((0,d._)({},e),{label:(0,p.__)("Enable OpenAI","tutor")}))})]}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sJ.formFooter,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{onClick:()=>t({action:"CLOSE"}),variant:"text",size:"small",children:(0,p.__)("Cancel","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{size:"small",onClick:o.handleSubmit(v),loading:l.isPending,children:(0,p.__)("Save","tutor")})]})]}),children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sJ.formWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(sM,{type:"warning",icon:"warning",children:i?(0,p.__)("Your configured AI connector does not support image generation, or no AI connector is configured. Please configure an image-capable connector (such as OpenAI or Google) in WordPress settings to generate images in Tutor LMS.","tutor"):(0,p.__)("No AI connector is configured yet. To use AI features in Tutor LMS, set up at least one connector such as OpenAI, Anthropic, or Google Gemini from WordPress Settings > Connectors.","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:sJ.formFooter,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{onClick:()=>t({action:"CLOSE"}),variant:"text",size:"small",children:(0,p.__)("Cancel","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{size:"small",onClick:()=>{window.open(s$,"_blank")},children:(0,p.__)("Configure Connectors","tutor")})]})]})})})})})};/* export default */const sX=sZ;var sJ={wrapper:e=>{var t=e.isCurrentUserAdmin;return/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["20"] */.YK["20"],";",!t&&(0,s/* .css */.AH)(sj(),c/* .spacing["24"] */.YK["24"],c/* .spacing["6"] */.YK["6"]))},formWrapper:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["20"] */.YK["20"],";padding:",c/* .spacing["16"] */.YK["16"]," ",c/* .spacing["16"] */.YK["16"]," 0 ",c/* .spacing["16"] */.YK["16"],";"),infoText:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";",nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["8"] */.YK["8"],";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";a{",nh/* .styleUtils.resetButton */.x.resetButton,"      color:",c/* .colorTokens.text.brand */.I6.text.brand,";}"),formFooter:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex(),";justify-content:flex-end;gap:",c/* .spacing["16"] */.YK["16"],";border-top:1px solid ",c/* .colorTokens.stroke.divider */.I6.stroke.divider,";padding:",c/* .spacing["16"] */.YK["16"],";"),image:/*#__PURE__*/(0,s/* .css */.AH)("height:310px;width:100%;object-fit:cover;object-position:center;border-radius:",c/* .borderRadius["8"] */.Vq["8"],";"),message:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";"),title:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.heading4 */.I.heading4("medium"),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";margin-top:",c/* .spacing["4"] */.YK["4"],";text-wrap:pretty;")};// CONCATENATED MODULE: ./assets/src/js/v3/public/images/pro-placeholders/generate-text.webp
const s0=r.p+"js/images/generate-text-269f7e17.webp";// CONCATENATED MODULE: ./assets/src/js/v3/public/images/pro-placeholders/generate-text-2x.webp
const s1=r.p+"js/images/generate-text-2x-45983f4c.webp";// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormInput.tsx
function s2(){var e=(0,v._)(["\n        height: 32px;\n        padding: "," ",";\n      "]);s2=function t(){return e};return e}function s6(){var e=(0,v._)(["\n      svg {\n        color: ",";\n      }\n    "]);s6=function t(){return e};return e}var s4;var s5=!!nd/* .tutorConfig.tutor_pro_url */.P.tutor_pro_url;var s3=(s4=nd/* .tutorConfig.settings */.P.settings)===null||s4===void 0?void 0:s4.chatgpt_key_exist;var s8=e=>{var t=e.size,r=t===void 0?"regular":t,n=e.label,i=e.type,o=i===void 0?"text":i,s=e.maxLimit,l=e.field,c=e.fieldState,f=e.disabled,v=e.readOnly,m=e.loading,g=e.placeholder,w=e.helpText,x=e.onChange,k=e.onKeyDown,A=e.isHidden,Y=e.isClearable,I=Y===void 0?false:Y,T=e.isSecondary,D=T===void 0?false:T,M=e.removeBorder,C=e.dataAttribute,O=e.isInlineLabel,E=O===void 0?false:O,H=e.isPassword,S=H===void 0?false:H,F=e.style,L=e.formFieldWrapperCss,N=e.inputContainerCss,W=e.selectOnFocus,P=W===void 0?false:W,R=e.autoFocus,K=R===void 0?false:R,j=e.generateWithAi,B=j===void 0?false:j,z=e.isMagicAi,V=z===void 0?false:z,U=e.allowNegative,G=U===void 0?false:U,q=e.onClickAiButton;var Q;var $=(0,_._)((0,h.useState)(o),2),Z=$[0],X=$[1];var J=(0,n2/* .useModal */.h)().showModal;var ee=(0,h.useRef)(null);var et=(Q=l.value)!==null&&Q!==void 0?Q:"";var er=undefined;if(Z==="number"){et=(0,ng/* .parseNumberOnly */.TW)("".concat(et),G).replace(/(\..*)\./g,"$1")}if(s){er={maxLimit:s,inputCharacter:et.toString().length}}var en=(0,d._)({},(0,nu/* .isDefined */.O9)(C)&&{[C]:true});var ei=()=>{if(!s5){J({component:sA,props:{image:s0,image2x:s1}})}else if(!s3){J({component:sX,props:{image:s0,image2x:s1}})}else{J({component:s_,isMagicAi:true,props:{title:(0,p.__)("AI Studio","tutor"),icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"magicAiColorize",width:24,height:24}),characters:120,field:l,fieldState:c,format:"title",is_html:false,fieldLabel:(0,p.__)("Create a Compelling Title","tutor"),fieldPlaceholder:(0,p.__)("Describe the main focus of your course in a few words","tutor")}});q===null||q===void 0?void 0:q()}};return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:n,field:l,fieldState:c,disabled:f,readOnly:v,loading:m,placeholder:g,helpText:w,isHidden:A,characterCount:er,isSecondary:D,removeBorder:M,isInlineLabel:E,inputStyle:F,wrapperCss:L,inputContainerCss:N,generateWithAi:B,onClickAiButton:ei,isMagicAi:V,children:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)(a/* .Fragment */.FK,{children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:s9.container(I||S),children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},l,e,en),{css:[e.css,s9.input(r)],type:Z==="number"?"text":Z,value:et,autoFocus:K,onChange:e=>{var t=e.target.value;var r=Z==="number"?(0,ng/* .parseNumberOnly */.TW)(t):t;l.onChange(r);if(x){x(r)}},onClick:e=>{e.stopPropagation()},onKeyDown:e=>{e.stopPropagation();k===null||k===void 0?void 0:k(e.key)},autoComplete:"off",ref:e=>{l.ref(e);// @ts-ignore
ee.current=e;// this is not ideal but it is the only way to set ref to the input element
},onFocus:()=>{if(!P||!ee.current){return}ee.current.select()}})),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:S,children:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{isIconOnly:true,variant:"text",size:"small",onClick:()=>X(e=>e==="password"?"text":"password"),icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"eye",width:24,height:24}),"aria-label":(0,p.__)("Show/Hide Password","tutor"),buttonCss:s9.eyeButton({type:Z})})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:I&&!!l.value&&Z!=="password",children:/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{isIconOnly:true,variant:"text",size:"small",onClick:()=>l.onChange(""),buttonCss:nh/* .styleUtils.inputClearButton */.x.inputClearButton,icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"cross",width:24,height:24}),"aria-label":(0,p.__)("Clear","tutor")})})]})})}})};/* export default */const s7=nv(s8);var s9={input:e=>/*#__PURE__*/(0,s/* .css */.AH)("&.tutor-input-field:not(textarea){min-height:auto;",e==="small"&&(0,s/* .css */.AH)(s2(),c/* .spacing["6"] */.YK["6"],c/* .spacing["12"] */.YK["12"]),"}"),container:e=>/*#__PURE__*/(0,s/* .css */.AH)("position:relative;display:flex;input{&.tutor-input-field{",e&&"padding-right: ".concat(c/* .spacing["36"] */.YK["36"],";"),";}}"),eyeButton:e=>{var t=e.type;return/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.inputClearButton */.x.inputClearButton,";",t!=="password"&&(0,s/* .css */.AH)(s6(),c/* .colorTokens.icon.brand */.I6.icon.brand))}};// CONCATENATED MODULE: ./assets/src/js/v3/shared/atoms/Radio.tsx
function le(){var e=(0,v._)(["\n      color: ",";\n    "]);le=function t(){return e};return e}function lt(){var e=(0,v._)(["\n        margin-right: ",";\n      "]);lt=function t(){return e};return e}var lr=/*#__PURE__*/(m()).forwardRef((e,t)=>{var r=e.name,n=e.checked,i=e.readOnly,o=e.disabled,s=o===void 0?false:o,l=e.labelCss,c=e.label,d=e.icon,u=e.value,f=e.onChange,p=e.onBlur,v=e.description;var h=(0,ng/* .nanoid */.Ak)();return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:ln.wrapper,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("label",{htmlFor:h,css:[ln.container(s),l],children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",{ref:t,id:h,name:r,type:"radio",checked:n,readOnly:i,value:u,disabled:s,onChange:f,onBlur:p,css:[ln.radio(c)]}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{}),d,c]}),v&&/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:ln.description,children:v})]})});var ln={wrapper:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.display.flex */.x.display.flex("column"),";gap:",c/* .spacing["8"] */.YK["8"],";"),container:e=>/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";display:flex;align-items:center;cursor:pointer;user-select:none;",e&&(0,s/* .css */.AH)(le(),c/* .colorTokens.text.disable */.I6.text.disable)),radio:function e(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"";return/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;opacity:0;height:0;width:0;cursor:pointer;& + span{position:relative;cursor:pointer;height:18px;width:18px;background-color:",c/* .colorTokens.background.white */.I6.background.white,";border:2px solid ",c/* .colorTokens.stroke["default"] */.I6.stroke["default"],";border-radius:100%;",e&&(0,s/* .css */.AH)(lt(),c/* .spacing["10"] */.YK["10"]),"}& + span::before{content:'';position:absolute;left:3px;top:3px;background-color:",c/* .colorTokens.background.white */.I6.background.white,";width:8px;height:8px;border-radius:100%;}&:checked + span{border-color:",c/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";}&:checked + span::before{background-color:",c/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";}&:focus-visible{& + span{outline:2px solid ",c/* .colorTokens.stroke.brand */.I6.stroke.brand,";outline-offset:1px;}}")},description:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";padding-left:30px;")};/* export default */const li=lr;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormRadioGroup.tsx
var lo=e=>{var t=e.field,r=e.fieldState,n=e.label,i=e.options,o=i===void 0?[]:i,s=e.disabled,l=e.wrapperCss,c=e.onSelect,f=e.onSelectRender;return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{field:t,fieldState:r,label:n,disabled:s,children:e=>{var r=e.css,n=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:l,children:o.map((e,i)=>/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsx */.Y)(li,(0,u._)((0,d._)({},n),{inputCss:r,value:e.value,label:e.label,disabled:e.disabled||s,labelCss:e.labelCss,checked:t.value===e.value,description:e.description,onChange:()=>{t.onChange(e.value);if(c){c(e)}}})),f&&t.value===e.value&&f(e),e.legend&&/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:ls.radioLegend,children:e.legend})]},i))})}})};/* export default */const la=lo;var ls={radioLegend:/*#__PURE__*/(0,s/* .css */.AH)("margin-left:",c/* .spacing["28"] */.YK["28"],";",g/* .typography.body */.I.body(),";color:",c/* .colorTokens.text.subdued */.I6.text.subdued,";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/CouponInfo.tsx
var ll=[{label:(0,p.__)("Code","tutor"),value:"code"},{label:(0,p.__)("Automatic","tutor"),value:"automatic"}];function lc(){var e=new URLSearchParams(window.location.search);var t=e.get("coupon_id");var r=!!t;var n=(0,f/* .useFormContext */.xW)();var i=n.watch("coupon_type");function o(){var e=(0,ng/* .generateCouponCode */.z$)();n.setValue("coupon_code",e,{shouldValidate:true})}var s=[{label:(0,p.__)("Active","tutor"),value:"active"},{label:(0,p.__)("Inactive","tutor"),value:"inactive"},{label:(0,p.__)("Trash","tutor"),value:"trash"}];return/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{bordered:true,css:lu.discountWrapper,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lu.couponWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(no,{children:(0,p.__)("Coupon Info","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)(na,{children:(0,p.__)("Create a coupon code or set up automatic discounts.","tutor")})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"coupon_type",control:n.control,render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(la,(0,u._)((0,d._)({},e),{label:(0,p.__)("Method","tutor"),options:ll,wrapperCss:lu.radioWrapper,disabled:r}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"coupon_title",control:n.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{label:(0,p.__)("Title","tutor"),placeholder:/* translators: %s is the current year (e.g., 2025) */(0,p.sprintf)((0,p.__)("e.g. Summer Sale %s","tutor"),(0,aD/* .format */.GP)(new Date,nJ/* .DateFormats.year */.UA.year))}))}),i==="code"&&/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lu.couponCodeWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"coupon_code",control:n.control,rules:(0,d._)({},i8(),oo(50)),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{label:(0,p.__)("Coupon Code","tutor"),placeholder:(0,p.__)("e.g. SUMMER20","tutor"),disabled:r}))}),!r&&/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{"data-testid":"generate-code",variant:"text",onClick:o,buttonCss:lu.generateCode,children:(0,p.__)("Generate Code","tutor")})]}),r&&/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"coupon_status",control:n.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(iz,(0,u._)((0,d._)({},e),{label:(0,p.__)("Coupon status","tutor"),options:s}))})]})}/* export default */const ld=lc;var lu={discountWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),couponWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";"),couponCodeWrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;"),radioWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["40"] */.YK["40"],";"),generateCode:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";color:",c/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";position:absolute;right:",c/* .spacing["0"] */.YK["0"],";top:",c/* .spacing["0"] */.YK["0"],";min-height:auto;padding-inline:",c/* .spacing["4"] */.YK["4"],";&:hover,&:active,&:focus{color:",c/* .colorTokens.action.primary.hover */.I6.action.primary.hover,";}")};// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormCheckbox.tsx
var lf=e=>{var t=e.field,r=e.fieldState,n=e.disabled,i=e.value,o=e.onChange,s=e.label,l=e.description,c=e.helpText,f=e.isHidden,p=e.labelCss;return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{field:t,fieldState:r,isHidden:f,children:e=>{var r=e.css,f=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lv.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(ok,(0,u._)((0,d._)({},t,f),{inputCss:r,labelCss:p,value:i,disabled:n,checked:t.value,label:s,onChange:()=>{t.onChange(!t.value);if(o){o(!t.value)}}})),c&&/*#__PURE__*/(0,a/* .jsx */.Y)(ne,{content:c,placement:"top",allowHTML:true,children:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"info",width:20,height:20})})]}),l&&/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:lv.description,children:l})]})}})};/* export default */const lp=lf;var lv={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;align-items:center;gap:",c/* .spacing["6"] */.YK["6"],";& > div{display:flex;color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";}"),description:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),"    color:",c/* .colorTokens.text.hints */.I6.text.hints,";padding-left:30px;margin-top:",c/* .spacing["6"] */.YK["6"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/CouponLimitation.tsx
function lh(){var e=(0,f/* .useFormContext */.xW)();var t=e.watch("usage_limit_status");var r=e.watch("per_user_limit_status");return/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{bordered:true,css:lg.discountWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lg.couponWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(no,{children:(0,p.__)("Usage Limitation","tutor")})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lg.couponWrapper,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lg.limitWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"usage_limit_status",control:e.control,render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(lp,(0,u._)((0,d._)({},e),{label:(0,p.__)("Limit number of times this coupon can be used in total","tutor"),labelCss:lg.checkBoxLabel}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:t,children:/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"total_usage_limit",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lg.limitInput,children:/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{type:"number",placeholder:(0,p.__)("0","tutor")}))})})})]})}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lg.couponWrapper,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lg.limitWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"per_user_limit_status",control:e.control,render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(lp,(0,u._)((0,d._)({},e),{label:(0,p.__)("Limit number of times this coupon can be used by a customer","tutor"),labelCss:lg.checkBoxLabel}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:r,children:/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"per_user_usage_limit",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lg.limitInput,children:/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{type:"number",placeholder:(0,p.__)("0","tutor")}))})})})]})})]})}/* export default */const lm=lh;var lg={discountWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),couponWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";"),limitWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["8"] */.YK["8"],";"),checkBoxLabel:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.title */.I6.text.title,";"),limitInput:/*#__PURE__*/(0,s/* .css */.AH)("width:fit-content;margin-left:",c/* .spacing["28"] */.YK["28"],";")};// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js
var lb=r(65814);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
var ly=r(51581);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructNow.js
/**
 * @name constructNow
 * @category Generic Helpers
 * @summary Constructs a new current date using the passed value constructor.
 * @pure false
 *
 * @description
 * The function constructs a new current date using the constructor from
 * the reference date. It helps to build generic functions that accept date
 * extensions and use the current date.
 *
 * It defaults to `Date` if the passed reference date is a number or a string.
 *
 * @param date - The reference date to take constructor from
 *
 * @returns Current date initialized using the given date constructor
 *
 * @example
 * import { constructNow, isSameDay } from 'date-fns'
 *
 * function isToday<DateType extends Date>(
 *   date: DateArg<DateType>,
 * ): boolean {
 *   // If we were to use `new Date()` directly, the function would  behave
 *   // differently in different timezones and return false for the same date.
 *   return isSameDay(date, constructNow(date));
 * }
 */function l_(e){return(0,ly/* .constructFrom */.w)(e,Date.now())}// Fallback for modularized imports:
/* export default */const lw=/* unused pure expression or super */null&&l_;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js
var lx=r(78605);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
var lk=r(46779);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameDay.js
/**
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
 */function lA(e,t,r){const[n,i]=(0,lx/* .normalizeDates */.x)(r?.in,e,t);return+(0,lk/* .startOfDay */.o)(n)===+(0,lk/* .startOfDay */.o)(i)}// Fallback for modularized imports:
/* export default */const lY=/* unused pure expression or super */null&&lA;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isToday.js
/**
 * The {@link isToday} function options.
 *//**
 * @name isToday
 * @category Day Helpers
 * @summary Is the given date today?
 * @pure false
 *
 * @description
 * Is the given date today?
 *
 * @param date - The date to check
 * @param options - An object with options
 *
 * @returns The date is today
 *
 * @example
 * // If today is 6 October 2014, is 6 October 14:00:00 today?
 * const result = isToday(new Date(2014, 9, 6, 14, 0))
 * //=> true
 */function lI(e,t){return lA((0,ly/* .constructFrom */.w)(t?.in||e,e),l_(t?.in||e))}// Fallback for modularized imports:
/* export default */const lT=/* unused pure expression or super */null&&lI;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
var lD=r(9067);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addDays.js
/**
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
 */function lM(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);if(isNaN(t))return(0,ly/* .constructFrom */.w)(r?.in||e,NaN);// If 0 days, no-op to avoid changing times in the hour before end of DST
if(!t)return n;n.setDate(n.getDate()+t);return n}// Fallback for modularized imports:
/* export default */const lC=/* unused pure expression or super */null&&lM;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isTomorrow.js
/**
 * The {@link isTomorrow} function options.
 *//**
 * @name isTomorrow
 * @category Day Helpers
 * @summary Is the given date tomorrow?
 * @pure false
 *
 * @description
 * Is the given date tomorrow?
 *
 * @param date - The date to check
 * @param options - An object with options
 *
 * @returns The date is tomorrow
 *
 * @example
 * // If today is 6 October 2014, is 7 October 14:00:00 tomorrow?
 * const result = isTomorrow(new Date(2014, 9, 7, 14, 0))
 * //=> true
 */function lO(e,t){return lA(e,lM(l_(t?.in||e),1),t)}// Fallback for modularized imports:
/* export default */const lE=/* unused pure expression or super */null&&lO;// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/EmptyPreviewDetail.tsx
var lH=()=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lF.wrapper,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("svg",{width:"250",height:"300",xmlns:"http://www.w3.org/2000/svg",children:[/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"10",y1:"20",x2:"80",y2:"20",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"50",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"50",x2:"200",y2:"50",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"80",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"80",x2:"180",y2:"80",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"110",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"110",x2:"120",y2:"110",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"10",y1:"160",x2:"80",y2:"160",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"190",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"190",x2:"140",y2:"190",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"220",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"220",x2:"180",y2:"220",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("circle",{cx:"30",cy:"250",r:"3",fill:"black",fillOpacity:"0.05"}),/*#__PURE__*/(0,a/* .jsx */.Y)("line",{x1:"50",y1:"250",x2:"120",y2:"250",stroke:"black",strokeWidth:"6px",strokeLinecap:"round",strokeOpacity:"0.05"})]})})};/* export default */const lS=lH;var lF={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("padding-left:",c/* .spacing["24"] */.YK["24"],";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/EmptyPreviewTop.tsx
var lL=()=>{return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lW.wrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"receiptPercent",width:32,height:32}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lW.description,children:(0,p.__)("Coupon preview will appear here","tutor")})]})};/* export default */const lN=lL;var lW={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;align-items:center;justify-content:center;gap:",c/* .spacing["12"] */.YK["12"],";padding:",c/* .spacing["32"] */.YK["32"]," ",c/* .spacing["20"] */.YK["20"],";svg{color:",c/* .colorTokens.icon.hints */.I6.icon.hints,";}"),description:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/CouponPreview.tsx
var lP=(e,t)=>{switch(e){case"all_courses":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off all courses","tutor"),t);case"all_bundles":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off all bundles","tutor"),t);case"all_courses_and_bundles":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off all courses and bundles","tutor"),t);case"all_membership_plans":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off all membership plans","tutor"),t);case"specific_courses":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off specific courses","tutor"),t);case"specific_bundles":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off specific bundles","tutor"),t);case"specific_category":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off specific category","tutor"),t);case"specific_membership_plans":// translators: %s: Percentage or Amount of discount
return(0,p.sprintf)((0,p.__)("%s off specific membership plans","tutor"),t);default:return""}};function lR(){var e=(0,f/* .useFormContext */.xW)();var t=e.watch("coupon_title");var r=e.watch("coupon_type");var n=e.watch("coupon_code");var i=e.watch("discount_type");var o=e.watch("discount_amount");var s=e.watch("start_date");var l=e.watch("start_time");var d=e.watch("end_date");var u=e.watch("applies_to");var v=e.watch("per_user_usage_limit");var h=e.watch("coupon_uses");var m=s&&l?"".concat(s," ").concat(l):"";var g=(0,lb/* .isValid */.f)(new Date(m))?"".concat(lI(new Date(m))?(0,p.__)("today","tutor"):lO(new Date(m))?(0,p.__)("tomorrow","tutor"):(0,aD/* .format */.GP)(new Date(m),nJ/* .DateFormats.activityDate */.UA.activityDate)):"";var y=i==="flat"?i6(Number(o)):"".concat(o!==null&&o!==void 0?o:0,"%");// translators: %d is the number of times the coupon was used
var _=h?(0,p.sprintf)((0,p.__)("Total %d times used","tutor"),h):"";// translators: %s is the date from which coupon is active
var w=(0,p.sprintf)((0,p.__)("Active from %s","tutor"),g);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lj.previewWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:t||o||n,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(lN,{}),children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lj.previewTop,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lj.saleSection,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lj.couponName,children:t}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:lj.discountText,children:"".concat(y," ").concat((0,p.__)("OFF","tutor"))})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("h1",{css:lj.couponCode,children:r==="automatic"?(0,p.__)("Automatic","tutor"):n}),d&&/*#__PURE__*/(0,a/* .jsx */.Y)("p",{css:lj.couponSubtitle,children:/* translators: %s is the validity end date */(0,p.sprintf)((0,p.__)("Valid until %s","tutor"),(0,aD/* .format */.GP)(new Date(d),nJ/* .DateFormats.validityDate */.UA.validityDate))})]})}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lj.previewMiddle,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:lj.leftCircle}),/*#__PURE__*/(0,a/* .jsx */.Y)("span",{css:lj.rightCircle}),/*#__PURE__*/(0,a/* .jsxs */.FD)("svg",{width:"100%",height:"2",viewBox:"0 0 100 2",preserveAspectRatio:"none",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[/*#__PURE__*/(0,a/* .jsx */.Y)("title",{children:(0,p.__)("Right circle icon","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)("path",{d:"M0 1L100 1",stroke:c/* .colorTokens.stroke.border */.I6.stroke.border,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"7 7",vectorEffect:"non-scaling-stroke"})]})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o||g||_,fallback:/*#__PURE__*/(0,a/* .jsx */.Y)(lS,{}),children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:lj.previewBottom,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("h6",{css:lj.previewListTitle,children:(0,p.__)("Type","tutor")}),/*#__PURE__*/(0,a/* .jsx */.Y)("ul",{css:lj.previewList,"data-preview-list":true,children:/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:o,children:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{children:lP(u,y)})})})]})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:Number(v)===1||g,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("h6",{css:lj.previewListTitle,children:(0,p.__)("Details","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("ul",{css:lj.previewList,"data-preview-list":true,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:Number(v)===1,children:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{children:(0,p.__)("One use per customer","tutor")})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:g,children:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{children:w})})]})]})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:new Date(m)>new Date||_,children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsx */.Y)("h6",{css:lj.previewListTitle,children:(0,p.__)("Activity","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("ul",{css:lj.previewList,"data-preview-list":true,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:new Date(m)>new Date,children:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{children:(0,p.__)("Not active yet","tutor")})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:h,children:/*#__PURE__*/(0,a/* .jsx */.Y)("li",{children:_})})]})]})})]})})]})}/* export default */const lK=lR;var lj={previewWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["20"] */.YK["20"],";background-color:",c/* .colorTokens.background.white */.I6.background.white,";padding:",c/* .spacing["20"] */.YK["20"]," ",c/* .spacing["32"] */.YK["32"]," ",c/* .spacing["64"] */.YK["64"],";box-shadow:0px 2px 3px 0px rgba(0,0,0,0.25);border-radius:",c/* .borderRadius["6"] */.Vq["6"],";position:sticky;top:160px;",c/* .Breakpoint.mobile */.EA.mobile,"{overflow:hidden;}"),previewTop:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["6"] */.YK["6"],";align-items:center;"),previewMiddle:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;margin-block:",c/* .spacing["16"] */.YK["16"],";display:flex;width:100%;"),leftCircle:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;left:-",c/* .spacing["48"] */.YK["48"],";top:50%;transform:translate(0,-50%);width:32px;height:32px;border-radius:",c/* .borderRadius.circle */.Vq.circle,";background-color:",c/* .colorTokens.surface.navbar */.I6.surface.navbar,";box-shadow:inset 0px 2px 3px 0px rgba(0,0,0,0.25);&::before{content:'';position:absolute;width:50%;height:100%;background:",c/* .colorTokens.surface.navbar */.I6.surface.navbar,";}"),rightCircle:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;right:-",c/* .spacing["48"] */.YK["48"],";top:50%;transform:translate(0,-50%);width:32px;height:32px;border-radius:",c/* .borderRadius.circle */.Vq.circle,";background-color:",c/* .colorTokens.surface.navbar */.I6.surface.navbar,";box-shadow:inset 0px 2px 3px 0px rgba(0,0,0,0.25);&::before{content:'';position:absolute;width:50%;height:100%;background:",c/* .colorTokens.surface.navbar */.I6.surface.navbar,";right:0;}"),previewBottom:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["32"] */.YK["32"],";"),saleSection:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;justify-content:space-between;align-items:center;width:100%;"),couponName:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.heading6 */.I.heading6("medium"),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";"),discountText:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body("medium"),";color:",c/* .colorTokens.text.warning */.I6.text.warning,";"),couponCode:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.heading3 */.I.heading3("medium"),";color:",c/* .colorTokens.text.brand */.I6.text.brand,";margin-top:",c/* .spacing["24"] */.YK["24"],";word-break:break-all;"),couponSubtitle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.small */.I.small(),";color:",c/* .colorTokens.text.hints */.I6.text.hints,";"),previewListTitle:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption("medium"),";color:",c/* .colorTokens.text.primary */.I6.text.primary,";"),previewList:/*#__PURE__*/(0,s/* .css */.AH)("&[data-preview-list]{",g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.title */.I6.text.title,";list-style:disc;padding-left:",c/* .spacing["24"] */.YK["24"],";}")};// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US.js
var lB=r(90033);// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/locale/en-US.js
/** English (United States) locale extended with DayPicker-specific translations. */const lz={...lB/* .enUS */.c,labels:{labelDayButton:(e,t,r,n)=>{let i;if(n&&typeof n.format==="function"){i=n.format.bind(n)}else{i=(e,t)=>(0,aD/* .format */.GP)(e,t,{locale:lB/* .enUS */.c,...r})}let o=i(e,"PPPP");if(t.today)o=`Today, ${o}`;if(t.selected)o=`${o}, selected`;return o},labelMonthDropdown:"Choose the Month",labelNext:"Go to the Next Month",labelPrevious:"Go to the Previous Month",labelWeekNumber:e=>`Week ${e}`,labelYearDropdown:"Choose the Year",labelGrid:(e,t,r)=>{let n;if(r&&typeof r.format==="function"){n=r.format.bind(r)}else{n=(e,r)=>(0,aD/* .format */.GP)(e,r,{locale:lB/* .enUS */.c,...t})}return n(e,"LLLL yyyy")},labelGridcell:(e,t,r,n)=>{let i;if(n&&typeof n.format==="function"){i=n.format.bind(n)}else{i=(e,t)=>(0,aD/* .format */.GP)(e,t,{locale:lB/* .enUS */.c,...r})}let o=i(e,"PPPP");if(t?.today){o=`Today, ${o}`}return o},labelNav:"Navigation bar",labelWeekNumberHeader:"Week Number",labelWeekday:(e,t,r)=>{let n;if(r&&typeof r.format==="function"){n=r.format.bind(r)}else{n=(e,r)=>(0,aD/* .format */.GP)(e,r,{locale:lB/* .enUS */.c,...t})}return n(e,"cccc")}}};// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/constants/index.js
/**
 * The symbol to access the `TZDate`'s function to construct a new instance from
 * the provided value. It helps date-fns to inherit the time zone.
 */const lV=Symbol.for("constructDateFrom");// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzName/index.js
/**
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
 */function lU(e,t,r="long"){return new Intl.DateTimeFormat("en-US",{// Enforces engine to render the time. Without the option JavaScriptCore omits it.
hour:"numeric",timeZone:e,timeZoneName:r}).format(t).split(/\s/g)// Format.JS uses non-breaking spaces
.slice(2)// Skip the hour and AM/PM parts
.join(" ")};// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tzOffset/index.js
const lG={};const lq={};/**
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
 */function lQ(e,t){try{// Create `Intl.DateTimeFormat` with `"longOffset"` that gives us consistent
// date strings like `"5/19/2026, GMT-08:00"`.
const r=lG[e]||=new Intl.DateTimeFormat("en-US",{timeZone:e,timeZoneName:"longOffset"}).format;// Get `"-08:00"`.
const n=r(t).split("GMT")[1];// Avoid parsing the same offset string.
if(n in lq)return lq[n];// Calculate offset from `["-08", "00"]` and cache it.
return lZ(n,n.split(":"))}catch{// Fallback to manual parsing if the runtime doesn't support
// `±HH:MM/±HHMM/±HH`. See: https://github.com/nodejs/node/issues/53419.
if(e in lq)return lq[e];const t=e?.match(l$);if(t)return lZ(e,t.slice(1));return NaN}}const l$=/([+-]\d\d):?(\d\d)?/;function lZ(e,t){const r=+(t[0]||0);const n=+(t[1]||0);// Convert seconds to minutes by dividing by 60 to keep the function return in minutes.
const i=+(t[2]||0)/60;return lq[e]=r*60+n>0?r*60+n+i:r*60-n-i};// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/mini.js
// TZDate stores time in two `Date` objects because native `Date` can only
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
class lX extends Date{//#region static
constructor(...e){super();// Time zone string is always the last string argument unless date string
// is passed (as a single argument).
if(e.length>1&&typeof e[e.length-1]==="string"){this.timeZone=e.pop()}this.internal=new Date;// Validate the time zone by checking its offset.
if(isNaN(lQ(this.timeZone,this))){this.setTime(NaN)}else{if(!e.length){// No arguments passed: use current time
this.setTime(Date.now())}else if(typeof e[0]==="number"&&(e.length===1||e.length===2&&typeof e[1]!=="number")){// Timestamp passed: use it as is
this.setTime(e[0])}else if(typeof e[0]==="string"){// `Date` string passed: parse it as external date
this.setTime(+new Date(e[0]))}else if(e[0]instanceof Date){// `Date` passed: use its timestamp
this.setTime(+e[0])}else{// `Date` values passed:
// Set it as external date.
this.setTime(+new Date(...e));// Adjust internal and external dates considering that we might have
// landed on the DST hour.
l2(this,e)}}}static tz(e,...t){return t.length?new lX(...t,e):new lX(Date.now(),e)}//#endregion
//#region time zone
withTimeZone(e){return new lX(+this,e)}getTimezoneOffset(){const e=-lQ(this.timeZone,this);// Remove the seconds offset using `Math.floor` for negative UTC time zones
// and `Math.ceil` for positive UTC time zones.
return e>0?Math.floor(e):Math.ceil(e)}//#endregion
//#region time
setTime(e){// Use the native `setTime` to the external date time.
Date.prototype.setTime.apply(this,arguments);// Then apply it to the internal date adjusting to the timezone offset.
l0(this);return+this}//#endregion
//#region date-fns integration
[Symbol.for("constructDateFrom")](e){return new lX(+new Date(e),this.timeZone)}}// Assign getters and setters
const lJ=/^(get|set)(?!UTC)/;Object.getOwnPropertyNames(Date.prototype).forEach(e=>{if(!lJ.test(e))return;const t=e.replace(lJ,"$1UTC");// Filter out methods without UTC counterparts
if(!lX.prototype[t])return;if(e.startsWith("get")){// Delegate to internal date's UTC method
lX.prototype[e]=function(){return this.internal[t]()}}else{// Assign regular setter
lX.prototype[e]=function(){Date.prototype[t].apply(this.internal,arguments);l1(this);return+this};// Assign UTC setter
lX.prototype[t]=function(){Date.prototype[t].apply(this,arguments);l0(this);return+this}}});/**
 * @internal
 * Function syncs time to internal date, applying the current time zone offset.
 *
 * @param {Date} date - `Date` to sync
 */function l0(e){// Start internal from the same real timestamp as external.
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
Math.round(-lQ(e.timeZone,e)*60))}/**
 * @internal
 * Function syncs internal wall-clock fields into the external date.
 *
 * @param {Date} date - The date to sync
 */function l1(e){// Copy target-zone wall-clock fields from internal into external using native
// local setters. At this point external holds the right field values but they
// are interpreted in the system time zone; `adjustToSystemTZ` fixes that.
Date.prototype.setFullYear.call(e,e.internal.getUTCFullYear(),e.internal.getUTCMonth(),e.internal.getUTCDate());Date.prototype.setHours.call(e,e.internal.getUTCHours(),e.internal.getUTCMinutes(),e.internal.getUTCSeconds(),e.internal.getUTCMilliseconds());// Now we have to adjust the date to the system time zone
l2(e)}/**
 * @internal
 * Function adjusts the date to the system time zone. It uses the time zone
 * differences to calculate the offset and adjust the date.
 *
 * We use it when constructing `TZDate` and syncing the external date from
 * the internal one.
 *
 * @param {TZDate} date - `TZDate` to adjust.
 */function l2(e,t){// Keep the intended target-zone wall-clock value before native Date/system
// time zone normalization can move it. Later corrections compare against this
// value to distinguish intended DST normalization from accidental drift.
const r=Array.isArray(t)?l6(t):+e.internal;//#region Initial offset calculation
// Current target time zone offset at the native timestamp. It may include
// historical offset seconds, which we preserve for the seconds adjustment.
const n=lQ(e.timeZone,e);// Minute-precision target offset used by minute-based timestamp adjustments.
// Historical offsets can contain seconds, so we strip the fractional minute
// here and handle remaining seconds in the seconds adjustment below.
const i=n>0?Math.floor(n):Math.ceil(n);//#endregion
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
const o=new Date(+e);// Use UTC math so subtracting one hour cannot be normalized back into the
// same missing local DST hour.
o.setUTCHours(o.getUTCHours()-1);// Current system offset at the native timestamp.
const a=-new Date(+e).getTimezoneOffset();// System offset one real hour before the native timestamp.
const s=-new Date(+o).getTimezoneOffset();// Non-zero when the system offset changed between `prevHour` and `date`.
const l=a-s;// System offset to use in the later system-target offset difference.
// Defaults to the current system offset and switches to the previous offset
// only when native `Date` normalized a missing system wall time.
let c=a;if(l&&a!==i){// System wall-clock hour represented by the current external timestamp.
const r=Date.prototype.getHours.apply(e);// Target wall-clock hour currently stored in internal fields. Constructors
// get it from arguments because internal may have already been synced from
// the normalized external timestamp; setters get it directly from internal.
const n=Array.isArray(t)?t[3]||0:e.internal.getUTCHours();if(r!==n){// Check whether using the current system offset would keep the target
// offset unchanged. If so, the only DST jump we crossed is the system
// one, so the diff should use the pre-DST system offset.
const t=new Date(+e);// Difference that the later offset-diff step would apply with the
// current system offset.
const r=a-i;if(r)t.setUTCMinutes(t.getUTCMinutes()+r);// Target offset after applying the current system offset difference.
const n=lQ(e.timeZone,t);// Target offset without historical seconds, matching `offset`.
const o=n>0?Math.floor(n):Math.ceil(n);if(o===i)c=s}}//#endregion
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
const d=c-i;if(d)// Apply the system-target minute difference to external. Internal is
// rebuilt from the final external timestamp after all adjustments are
// complete.
//
//   o  external as target: 2023-01-31 23:00
//   |
//   |  add `offsetDiff`
//   v
//   x  external as target: 2023-02-01 12:00
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+d);//#endregion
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
const u=new Date(+e);// Zero UTC seconds before reading system seconds. Any remaining local seconds
// then come from the system time zone offset rather than from the timestamp's
// own seconds value.
u.setUTCSeconds(0);// Seconds part contributed by the system time zone offset. Negative offsets
// need wrapping because `Date#getSeconds()` returns values in the 0..59 range.
const f=a>0?u.getSeconds():(u.getSeconds()-60)%60;// Seconds part contributed by the target time zone offset.
const p=Math.round(-(lQ(e.timeZone,e)*60))%60;if(p||f)// Apply the remaining second-level system-target difference to external.
//
//   o  external as Asia/Singapore: 1900-01-01 00:00:56
//   |
//   |  + `secondsOffset`
//   |  + `systemSecondsOffset`
//   v
//   x  external as Asia/Singapore: 1900-01-01 00:00:31
//
Date.prototype.setUTCSeconds.call(e,Date.prototype.getUTCSeconds.call(e)+p+f);//#endregion
//#region Post-adjustment DST fix
// The first system-target offset move can cross a target-zone DST boundary.
//
// When that happens, the target offset at the new external timestamp differs
// from the target offset used for `offsetDiff`. We compare the original move
// with the move that would be calculated at the new timestamp, then apply the
// difference to external.
// Target offset at the current external timestamp, including historical
// seconds for the later seconds adjustment.
const v=lQ(e.timeZone,e);// Minute-precision target offset at the current external timestamp.
const h=v>0?Math.floor(v):Math.ceil(v);// System offset at the current external timestamp.
const m=-new Date(+e).getTimezoneOffset();// System-target offset difference at the current external timestamp.
const g=m-h;// Whether the target offset changed after the first offset move.
const b=h!==i;// Difference between the current offset move and the move already applied.
const y=g-d;// If the first offset move already normalized a target DST gap forward, the
// generic post-DST correction below would undo that valid normalization. This
// happens, for example, with America/New_York 02:00 during spring-forward when
// the system zone also changes offset around the same instant.
const _=h-i;// Candidate timestamp that would represent the requested wall-clock time with
// the post-transition target offset. If it still does not round-trip to the
// requested wall-clock fields, the requested time is inside a target DST gap.
const w=r-h*60*1e3;// Only positive target offset shifts are spring-forward gaps. Negative shifts
// are fall-back overlaps and still need the regular post-adjustment path.
const x=_>0&&l4(e)-r===_*60*1e3&&l4(e,w)!==r;if(b&&y&&!x){// Apply the target-DST correction to external. In the backward-crossing case
// shown here, this lands on an intermediate value that needs `offsetChange`
// below.
//
//   o  external as America/New_York: 2023-03-12 03:00 EDT
//   |
//   |  + `postDiff`
//   v
//   x  external as America/New_York: 2023-03-12 01:00 EST
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+y);// Target offset after applying `postDiff`. It may change again if the
// correction itself crosses a target-zone DST boundary.
const t=lQ(e.timeZone,e);// Minute-precision target offset after applying `postDiff`.
const r=t>0?Math.floor(t):Math.ceil(t);// Offset change caused by the `postDiff` move itself.
const n=h-r;// If the correction moved external backward across the target DST boundary,
// apply the boundary change so external lands on the valid target-zone
// timestamp. Forward crossings are already normalized by native Date, and
// applying this correction there would undo the valid post-DST result.
if(n&&y<0){// Apply the second target-DST correction to external.
//
//   o  external as America/New_York: 2023-03-12 01:00 EST
//   |
//   |  + `offsetChange`
//   v
//   x  external as America/New_York: 2023-03-12 03:00 EDT
//
Date.prototype.setUTCMinutes.call(e,Date.prototype.getUTCMinutes.call(e)+n)}}//#endregion
// Rebuild internal wall-clock fields from the final external timestamp.
l0(e);// Native Date can normalize historical system offsets with minute and second
// precision before we adjust to the target time zone. Correct only small
// historical drift so DST gap normalization (usually one hour) remains intact.
const k=t?r:r+p*1e3;const A=k-+e.internal;if(A&&Math.abs(A)<30*60*1e3){Date.prototype.setTime.call(e,+e+A);l0(e)}}function l6(e){// Mirror Date's date-value constructor defaults while preserving explicit
// `undefined` behavior. Missing month/day default, but passed `undefined`
// should remain invalid just like `Date.UTC(year, undefined, ...)`.
return Date.UTC(e[0],e.length>1?e[1]:0,e.length>2?e[2]:1,...e.slice(3))}function l4(e,t){// Compute the target-zone wall-clock representation for a timestamp without
// mutating the TZDate. This mirrors syncToInternal for temporary checks.
const r=new Date(t??+e);r.setUTCSeconds(r.getUTCSeconds()-Math.round(-lQ(e.timeZone,r)*60));return+r};// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/date/index.js
class l5 extends lX{//#region static
static tz(e,...t){return t.length?new l5(...t,e):new l5(Date.now(),e)}//#endregion
//#region representation
toISOString(){const[e,t,r]=this.tzComponents();const n=`${e}${t}:${r}`;return this.internal.toISOString().slice(0,-1)+n}toString(){// "Tue Aug 13 2024 07:50:19 GMT+0800 (Singapore Standard Time)";
return`${this.toDateString()} ${this.toTimeString()}`}toDateString(){// toUTCString returns RFC 7231 ("Mon, 12 Aug 2024 23:36:08 GMT")
const[e,t,r,n]=this.internal.toUTCString().split(" ");// "Tue Aug 13 2024"
return`${e?.slice(0,-1)} ${r} ${t} ${n}`}toTimeString(){// toUTCString returns RFC 7231 ("Mon, 12 Aug 2024 23:36:08 GMT")
const e=this.internal.toUTCString().split(" ")[4];const[t,r,n]=this.tzComponents();// "07:42:23 GMT+0800 (Singapore Standard Time)"
return`${e} GMT${t}${r}${n} (${lU(this.timeZone,this)})`}toLocaleString(e,t){return Date.prototype.toLocaleString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}toLocaleDateString(e,t){return Date.prototype.toLocaleDateString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}toLocaleTimeString(e,t){return Date.prototype.toLocaleTimeString.call(this,e,{...t,timeZone:t?.timeZone||this.timeZone})}//#endregion
//#region private
tzComponents(){const e=this.getTimezoneOffset();const t=e>0?"-":"+";const r=String(Math.floor(Math.abs(e)/60)).padStart(2,"0");const n=String(Math.abs(e)%60).padStart(2,"0");return[t,r,n]}//#endregion
withTimeZone(e){return new l5(+this,e)}//#region date-fns integration
[Symbol.for("constructDateFrom")](e){return new l5(+new Date(e),this.timeZone)}};// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/tz/index.js
/**
 * The function creates accepts a time zone and returns a function that creates
 * a new `TZDate` instance in the time zone from the provided value. Use it to
 * provide the context for the date-fns functions, via the `in` option.
 *
 * @param timeZone - Time zone name (IANA or UTC offset)
 *
 * @returns Function that creates a new `TZDate` instance in the time zone
 */const l3=e=>t=>TZDate.tz(e,+new Date(t));// CONCATENATED MODULE: ./node_modules/.pnpm/@date-fns+tz@1.5.0/node_modules/@date-fns/tz/index.js
;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMonths.js
/**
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
 */function l8(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);if(isNaN(t))return(0,ly/* .constructFrom */.w)(r?.in||e,NaN);if(!t){// If 0 months, no-op to avoid changing times in the hour before end of DST
return n}const i=n.getDate();// The JS Date object supports date math by accepting out-of-bounds values for
// month, day, etc. For example, new Date(2020, 0, 0) returns 31 Dec 2019 and
// new Date(2020, 13, 1) returns 1 Feb 2021.  This is *almost* the behavior we
// want except that dates will wrap around the end of a month, meaning that
// new Date(2020, 13, 31) will return 3 Mar 2021 not 28 Feb 2021 as desired. So
// we'll default to the end of the desired month by adding 1 to the desired
// month and using a date of 0 to back up one day to the end of the desired
// month.
const o=(0,ly/* .constructFrom */.w)(r?.in||e,n.getTime());o.setMonth(n.getMonth()+t+1,0);const a=o.getDate();if(i>=a){// If we're already at the end of the month, then this is the correct date
// and we're done.
return o}else{// Otherwise, we now know that setting the original day-of-month value won't
// cause an overflow, so set the desired day-of-month. Note that we can't
// just set the date of `endOfDesiredMonth` because that object may have had
// its time changed in the unusual case where where a DST transition was on
// the last day of the month and its local time was in the hour skipped or
// repeated next to a DST transition.  So we use `date` instead which is
// guaranteed to still have the original time.
n.setFullYear(o.getFullYear(),o.getMonth(),i);return n}}// Fallback for modularized imports:
/* export default */const l7=/* unused pure expression or super */null&&l8;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addWeeks.js
/**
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
 */function l9(e,t,r){return lM(e,t*7,r)}// Fallback for modularized imports:
/* export default */const ce=/* unused pure expression or super */null&&l9;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addYears.js
/**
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
 */function ct(e,t,r){return l8(e,t*12,r)}// Fallback for modularized imports:
/* export default */const cr=/* unused pure expression or super */null&&ct;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js
var cn=r(29371);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarMonths.js
/**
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
 */function ci(e,t,r){const[n,i]=(0,lx/* .normalizeDates */.x)(r?.in,e,t);const o=n.getFullYear()-i.getFullYear();const a=n.getMonth()-i.getMonth();return o*12+a}// Fallback for modularized imports:
/* export default */const co=/* unused pure expression or super */null&&ci;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeInterval.js
function ca(e,t){const[r,n]=(0,lx/* .normalizeDates */.x)(e,t.start,t.end);return{start:r,end:n}};// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMonthOfInterval.js
/**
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
 */function cs(e,t){const{start:r,end:n}=ca(t?.in,e);let i=+r>+n;const o=i?+r:+n;const a=i?n:r;a.setHours(0,0,0,0);a.setDate(1);let s=t?.step??1;if(!s)return[];if(s<0){s=-s;i=!i}const l=[];while(+a<=o){l.push((0,ly/* .constructFrom */.w)(r,a));a.setMonth(a.getMonth()+s)}return i?l.reverse():l}// Fallback for modularized imports:
/* export default */const cl=/* unused pure expression or super */null&&cs;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachYearOfInterval.js
/**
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
 */function cc(e,t){const{start:r,end:n}=ca(t?.in,e);let i=+r>+n;const o=i?+r:+n;const a=i?n:r;a.setHours(0,0,0,0);a.setMonth(0,1);let s=t?.step??1;if(!s)return[];if(s<0){s=-s;i=!i}const l=[];while(+a<=o){l.push((0,ly/* .constructFrom */.w)(r,a));a.setFullYear(a.getFullYear()+s)}return i?l.reverse():l}// Fallback for modularized imports:
/* export default */const cd=/* unused pure expression or super */null&&cc;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js
var cu=r(88296);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfWeek.js
/**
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
 */function cf(e,t){const r=(0,cu/* .getDefaultOptions */.q)();const n=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0;const i=(0,lD/* .toDate */.a)(e,t?.in);const o=i.getDay();const a=(o<n?-7:0)+6-(o-n);i.setDate(i.getDate()+a);i.setHours(23,59,59,999);return i}// Fallback for modularized imports:
/* export default */const cp=/* unused pure expression or super */null&&cf;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfISOWeek.js
/**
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
 */function cv(e,t){return cf(e,{...t,weekStartsOn:1})}// Fallback for modularized imports:
/* export default */const ch=/* unused pure expression or super */null&&cv;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMonth.js
/**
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
 */function cm(e,t){const r=(0,lD/* .toDate */.a)(e,t?.in);const n=r.getMonth();r.setFullYear(r.getFullYear(),n+1,0);r.setHours(23,59,59,999);return r}// Fallback for modularized imports:
/* export default */const cg=/* unused pure expression or super */null&&cm;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfYear.js
/**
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
 */function cb(e,t){const r=(0,lD/* .toDate */.a)(e,t?.in);const n=r.getFullYear();r.setFullYear(n+1,0,0);r.setHours(23,59,59,999);return r}// Fallback for modularized imports:
/* export default */const cy=/* unused pure expression or super */null&&cb;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeek.js
var c_=r(82411);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMonth.js
/**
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
 */function cw(e,t){return(0,lD/* .toDate */.a)(e,t?.in).getMonth()}// Fallback for modularized imports:
/* export default */const cx=/* unused pure expression or super */null&&cw;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getYear.js
/**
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
 */function ck(e,t){return(0,lD/* .toDate */.a)(e,t?.in).getFullYear()}// Fallback for modularized imports:
/* export default */const cA=/* unused pure expression or super */null&&ck;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeek.js
var cY=r(37400);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isAfter.js
/**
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
 */function cI(e,t){return+(0,lD/* .toDate */.a)(e)>+(0,lD/* .toDate */.a)(t)}// Fallback for modularized imports:
/* export default */const cT=/* unused pure expression or super */null&&cI;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isBefore.js
/**
 * @name isBefore
 * @category Common Helpers
 * @summary Is the first date before the second one?
 *
 * @description
 * Is the first date before the second one?
 *
 * @param date - The date that should be before the other one to return true
 * @param dateToCompare - The date to compare with
 *
 * @returns The first date is before the second date
 *
 * @example
 * // Is 10 July 1989 before 11 February 1987?
 * const result = isBefore(new Date(1989, 6, 10), new Date(1987, 1, 11))
 * //=> false
 */function cD(e,t){return+(0,lD/* .toDate */.a)(e)<+(0,lD/* .toDate */.a)(t)}// Fallback for modularized imports:
/* export default */const cM=/* unused pure expression or super */null&&cD;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isDate.js
var cC=r(10974);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameMonth.js
/**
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
 */function cO(e,t,r){const[n,i]=(0,lx/* .normalizeDates */.x)(r?.in,e,t);return n.getFullYear()===i.getFullYear()&&n.getMonth()===i.getMonth()}// Fallback for modularized imports:
/* export default */const cE=/* unused pure expression or super */null&&cO;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isSameYear.js
/**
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
 */function cH(e,t,r){const[n,i]=(0,lx/* .normalizeDates */.x)(r?.in,e,t);return n.getFullYear()===i.getFullYear()}// Fallback for modularized imports:
/* export default */const cS=/* unused pure expression or super */null&&cH;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/max.js
/**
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
 */function cF(e,t){let r;let n=t?.in;e.forEach(e=>{// Use the first date object as the context function
if(!n&&typeof e==="object")n=ly/* .constructFrom.bind */.w.bind(null,e);const t=(0,lD/* .toDate */.a)(e,n);if(!r||r<t||isNaN(+t))r=t});return(0,ly/* .constructFrom */.w)(n,r||NaN)}// Fallback for modularized imports:
/* export default */const cL=/* unused pure expression or super */null&&cF;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/min.js
/**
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
 */function cN(e,t){let r;let n=t?.in;e.forEach(e=>{// Use the first date object as the context function
if(!n&&typeof e==="object")n=ly/* .constructFrom.bind */.w.bind(null,e);const t=(0,lD/* .toDate */.a)(e,n);if(!r||r>t||isNaN(+t))r=t});return(0,ly/* .constructFrom */.w)(n,r||NaN)}// Fallback for modularized imports:
/* export default */const cW=/* unused pure expression or super */null&&cN;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDaysInMonth.js
/**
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
 */function cP(e,t){const r=(0,lD/* .toDate */.a)(e,t?.in);const n=r.getFullYear();const i=r.getMonth();const o=(0,ly/* .constructFrom */.w)(r,0);o.setFullYear(n,i+1,0);o.setHours(0,0,0,0);return o.getDate()}// Fallback for modularized imports:
/* export default */const cR=/* unused pure expression or super */null&&cP;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMonth.js
/**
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
 */function cK(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);const i=n.getFullYear();const o=n.getDate();const a=(0,ly/* .constructFrom */.w)(r?.in||e,0);a.setFullYear(i,t,15);a.setHours(0,0,0,0);const s=cP(a);// Set the earlier date, allows to wrap Jan 31 to Feb 28
n.setMonth(t,Math.min(o,s));return n}// Fallback for modularized imports:
/* export default */const cj=/* unused pure expression or super */null&&cK;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setYear.js
/**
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
 */function cB(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);// Check if date is Invalid Date because Date.prototype.setFullYear ignores the value of Invalid Date
if(isNaN(+n))return(0,ly/* .constructFrom */.w)(r?.in||e,NaN);n.setFullYear(t);return n}// Fallback for modularized imports:
/* export default */const cz=/* unused pure expression or super */null&&cB;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeek.js
var cV=r(99404);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfMonth.js
/**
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
 */function cU(e,t){const r=(0,lD/* .toDate */.a)(e,t?.in);r.setDate(1);r.setHours(0,0,0,0);return r}// Fallback for modularized imports:
/* export default */const cG=/* unused pure expression or super */null&&cU;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js
var cq=r(42725);// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYear.js
var cQ=r(62040);// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getBroadcastWeeksInMonth.js
const c$=5;const cZ=4;/**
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
 */function cX(e,t){// Get the first day of the month
const r=t.startOfMonth(e);// Get the day of the week for the first day of the month (1-7, where 1 is Monday)
const n=r.getDay()>0?r.getDay():7;const i=t.addDays(e,-n+1);const o=t.addDays(i,c$*7-1);const a=t.getMonth(e)===t.getMonth(o)?c$:cZ;return a};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/startOfBroadcastWeek.js
/**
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
 */function cJ(e,t){const r=t.startOfMonth(e);const n=r.getDay();if(n===1){return r}else if(n===0){return t.addDays(r,-1*6)}else{return t.addDays(r,-1*(n-1))}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/endOfBroadcastWeek.js
/**
 * Returns the end date of the week in the broadcast calendar.
 *
 * The broadcast week ends on the last day of the last broadcast week for the
 * given date.
 *
 * @since 9.4.0
 * @param date The date for which to calculate the end of the broadcast week.
 * @param dateLib The date library to use for date manipulation.
 * @returns The end date of the broadcast week.
 */function c0(e,t){const r=cJ(e,t);const n=cX(e,t);const i=t.addDays(r,n*7-1);return i};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/classes/DateLib.js
/**
 * A wrapper class around [date-fns](http://date-fns.org) that provides utility
 * methods for date manipulation and formatting.
 *
 * @since 9.2.0
 * @example
 *   const dateLib = new DateLib({ locale: es });
 *   const newDate = dateLib.addDays(new Date(), 5);
 */class c1{/**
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
         */this.today=()=>{if(this.overrides?.today){return this.overrides.today()}if(this.options.timeZone){return l5.tz(this.options.timeZone)}return new this.Date};/**
         * Creates a new `Date` object with the specified year, month, and day.
         *
         * @since 9.5.0
         * @param year The year.
         * @param monthIndex The month (0-11).
         * @param date The day of the month.
         * @returns A new `Date` object.
         */this.newDate=(e,t,r)=>{if(this.overrides?.newDate){return this.overrides.newDate(e,t,r)}if(this.options.timeZone){return new l5(e,t,r,this.options.timeZone)}return new Date(e,t,r)};/**
         * Adds the specified number of days to the given date.
         *
         * @param date The date to add days to.
         * @param amount The number of days to add.
         * @returns The new date with the days added.
         */this.addDays=(e,t)=>{return this.overrides?.addDays?this.overrides.addDays(e,t):lM(e,t)};/**
         * Adds the specified number of months to the given date.
         *
         * @param date The date to add months to.
         * @param amount The number of months to add.
         * @returns The new date with the months added.
         */this.addMonths=(e,t)=>{return this.overrides?.addMonths?this.overrides.addMonths(e,t):l8(e,t)};/**
         * Adds the specified number of weeks to the given date.
         *
         * @param date The date to add weeks to.
         * @param amount The number of weeks to add.
         * @returns The new date with the weeks added.
         */this.addWeeks=(e,t)=>{return this.overrides?.addWeeks?this.overrides.addWeeks(e,t):l9(e,t)};/**
         * Adds the specified number of years to the given date.
         *
         * @param date The date to add years to.
         * @param amount The number of years to add.
         * @returns The new date with the years added.
         */this.addYears=(e,t)=>{return this.overrides?.addYears?this.overrides.addYears(e,t):ct(e,t)};/**
         * Returns the number of calendar days between the given dates.
         *
         * @param dateLeft The later date.
         * @param dateRight The earlier date.
         * @returns The number of calendar days between the dates.
         */this.differenceInCalendarDays=(e,t)=>{return this.overrides?.differenceInCalendarDays?this.overrides.differenceInCalendarDays(e,t):(0,cn/* .differenceInCalendarDays */.m)(e,t)};/**
         * Returns the number of calendar months between the given dates.
         *
         * @param dateLeft The later date.
         * @param dateRight The earlier date.
         * @returns The number of calendar months between the dates.
         */this.differenceInCalendarMonths=(e,t)=>{return this.overrides?.differenceInCalendarMonths?this.overrides.differenceInCalendarMonths(e,t):ci(e,t)};/**
         * Returns the months between the given dates.
         *
         * @param interval The interval to get the months for.
         */this.eachMonthOfInterval=e=>{return this.overrides?.eachMonthOfInterval?this.overrides.eachMonthOfInterval(e):cs(e)};/**
         * Returns the years between the given dates.
         *
         * @since 9.11.1
         * @param interval The interval to get the years for.
         * @returns The array of years in the interval.
         */this.eachYearOfInterval=e=>{const t=this.overrides?.eachYearOfInterval?this.overrides.eachYearOfInterval(e):cc(e);// Remove duplicates that may happen across DST transitions (e.g., "America/Sao_Paulo")
// See https://github.com/date-fns/tz/issues/72
const r=new Set(t.map(e=>this.getYear(e)));if(r.size===t.length){// No duplicates, return as is
return t}// Rebuild the array to ensure one date per year
const n=[];r.forEach(e=>{n.push(new Date(e,0,1))});return n};/**
         * Returns the end of the broadcast week for the given date.
         *
         * @param date The original date.
         * @returns The end of the broadcast week.
         */this.endOfBroadcastWeek=e=>{return this.overrides?.endOfBroadcastWeek?this.overrides.endOfBroadcastWeek(e):c0(e,this)};/**
         * Returns the end of the ISO week for the given date.
         *
         * @param date The original date.
         * @returns The end of the ISO week.
         */this.endOfISOWeek=e=>{return this.overrides?.endOfISOWeek?this.overrides.endOfISOWeek(e):cv(e)};/**
         * Returns the end of the month for the given date.
         *
         * @param date The original date.
         * @returns The end of the month.
         */this.endOfMonth=e=>{return this.overrides?.endOfMonth?this.overrides.endOfMonth(e):cm(e)};/**
         * Returns the end of the week for the given date.
         *
         * @param date The original date.
         * @returns The end of the week.
         */this.endOfWeek=(e,t)=>{return this.overrides?.endOfWeek?this.overrides.endOfWeek(e,t):cf(e,this.options)};/**
         * Returns the end of the year for the given date.
         *
         * @param date The original date.
         * @returns The end of the year.
         */this.endOfYear=e=>{return this.overrides?.endOfYear?this.overrides.endOfYear(e):cb(e)};/**
         * Formats the given date using the specified format string.
         *
         * @param date The date to format.
         * @param formatStr The format string.
         * @returns The formatted date string.
         */this.format=(e,t,r)=>{const n=this.overrides?.format?this.overrides.format(e,t,this.options):(0,aD/* .format */.GP)(e,t,this.options);if(this.options.numerals&&this.options.numerals!=="latn"){return this.replaceDigits(n)}return n};/**
         * Returns the ISO week number for the given date.
         *
         * @param date The date to get the ISO week number for.
         * @returns The ISO week number.
         */this.getISOWeek=e=>{return this.overrides?.getISOWeek?this.overrides.getISOWeek(e):(0,c_/* .getISOWeek */.s)(e)};/**
         * Returns the month of the given date.
         *
         * @param date The date to get the month for.
         * @returns The month.
         */this.getMonth=(e,t)=>{return this.overrides?.getMonth?this.overrides.getMonth(e,this.options):cw(e,this.options)};/**
         * Returns the year of the given date.
         *
         * @param date The date to get the year for.
         * @returns The year.
         */this.getYear=(e,t)=>{return this.overrides?.getYear?this.overrides.getYear(e,this.options):ck(e,this.options)};/**
         * Returns the local week number for the given date.
         *
         * @param date The date to get the week number for.
         * @returns The week number.
         */this.getWeek=(e,t)=>{return this.overrides?.getWeek?this.overrides.getWeek(e,this.options):(0,cY/* .getWeek */.N)(e,this.options)};/**
         * Checks if the first date is after the second date.
         *
         * @param date The date to compare.
         * @param dateToCompare The date to compare with.
         * @returns True if the first date is after the second date.
         */this.isAfter=(e,t)=>{return this.overrides?.isAfter?this.overrides.isAfter(e,t):cI(e,t)};/**
         * Checks if the first date is before the second date.
         *
         * @param date The date to compare.
         * @param dateToCompare The date to compare with.
         * @returns True if the first date is before the second date.
         */this.isBefore=(e,t)=>{return this.overrides?.isBefore?this.overrides.isBefore(e,t):cD(e,t)};/**
         * Checks if the given value is a Date object.
         *
         * @param value The value to check.
         * @returns True if the value is a Date object.
         */this.isDate=e=>{return this.overrides?.isDate?this.overrides.isDate(e):(0,cC/* .isDate */.$)(e)};/**
         * Checks if the given dates are on the same day.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are on the same day.
         */this.isSameDay=(e,t)=>{return this.overrides?.isSameDay?this.overrides.isSameDay(e,t):lA(e,t)};/**
         * Checks if the given dates are in the same month.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are in the same month.
         */this.isSameMonth=(e,t)=>{return this.overrides?.isSameMonth?this.overrides.isSameMonth(e,t):cO(e,t)};/**
         * Checks if the given dates are in the same year.
         *
         * @param dateLeft The first date to compare.
         * @param dateRight The second date to compare.
         * @returns True if the dates are in the same year.
         */this.isSameYear=(e,t)=>{return this.overrides?.isSameYear?this.overrides.isSameYear(e,t):cH(e,t)};/**
         * Returns the latest date in the given array of dates.
         *
         * @param dates The array of dates to compare.
         * @returns The latest date.
         */this.max=e=>{return this.overrides?.max?this.overrides.max(e):cF(e)};/**
         * Returns the earliest date in the given array of dates.
         *
         * @param dates The array of dates to compare.
         * @returns The earliest date.
         */this.min=e=>{return this.overrides?.min?this.overrides.min(e):cN(e)};/**
         * Sets the month of the given date.
         *
         * @param date The date to set the month on.
         * @param month The month to set (0-11).
         * @returns The new date with the month set.
         */this.setMonth=(e,t)=>{return this.overrides?.setMonth?this.overrides.setMonth(e,t):cK(e,t)};/**
         * Sets the year of the given date.
         *
         * @param date The date to set the year on.
         * @param year The year to set.
         * @returns The new date with the year set.
         */this.setYear=(e,t)=>{return this.overrides?.setYear?this.overrides.setYear(e,t):cB(e,t)};/**
         * Returns the start of the broadcast week for the given date.
         *
         * @param date The original date.
         * @returns The start of the broadcast week.
         */this.startOfBroadcastWeek=(e,t)=>{return this.overrides?.startOfBroadcastWeek?this.overrides.startOfBroadcastWeek(e,this):cJ(e,this)};/**
         * Returns the start of the day for the given date.
         *
         * @param date The original date.
         * @returns The start of the day.
         */this.startOfDay=e=>{return this.overrides?.startOfDay?this.overrides.startOfDay(e):(0,lk/* .startOfDay */.o)(e)};/**
         * Returns the start of the ISO week for the given date.
         *
         * @param date The original date.
         * @returns The start of the ISO week.
         */this.startOfISOWeek=e=>{return this.overrides?.startOfISOWeek?this.overrides.startOfISOWeek(e):(0,cV/* .startOfISOWeek */.b)(e)};/**
         * Returns the start of the month for the given date.
         *
         * @param date The original date.
         * @returns The start of the month.
         */this.startOfMonth=e=>{return this.overrides?.startOfMonth?this.overrides.startOfMonth(e):cU(e)};/**
         * Returns the start of the week for the given date.
         *
         * @param date The original date.
         * @returns The start of the week.
         */this.startOfWeek=(e,t)=>{return this.overrides?.startOfWeek?this.overrides.startOfWeek(e,this.options):(0,cq/* .startOfWeek */.k)(e,this.options)};/**
         * Returns the start of the year for the given date.
         *
         * @param date The original date.
         * @returns The start of the year.
         */this.startOfYear=e=>{return this.overrides?.startOfYear?this.overrides.startOfYear(e):(0,cQ/* .startOfYear */.D)(e)};this.options={locale:lz,...e};this.overrides=t}/**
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
     */getMonthYearOrder(){const e=this.options.locale?.code;if(!e){return"month-first"}return c1.yearFirstLocales.has(e)?"year-first":"month-first"}/**
     * Formats the month/year pair respecting locale conventions.
     *
     * @since 9.11.0
     */formatMonthYear(e){const{locale:t,timeZone:r,numerals:n}=this.options;const i=t?.code;if(i&&c1.yearFirstLocales.has(i)){try{const t=new Intl.DateTimeFormat(i,{month:"long",year:"numeric",timeZone:r,numberingSystem:n});const o=t.format(e);return o}catch{// Fallback to date-fns formatting below.
}}const o=this.getMonthYearOrder()==="year-first"?"y LLLL":"LLLL y";return this.format(e,o)}}c1.yearFirstLocales=new Set(["eu","hu","ja","ja-Hira","ja-JP","ko","ko-KR","lt","lt-LT","lv","lv-LV","mn","mn-MN","zh","zh-CN","zh-HK","zh-TW"]);/** The default locale (English). *//**
 * The default date library with English locale.
 *
 * @since 9.2.0
 */const c2=new c1;/**
 * @ignore
 * @deprecated Use `defaultDateLib`.
 */const c6=/* unused pure expression or super */null&&c2;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/UI.js
/**
 * Enum representing the UI elements composing DayPicker. These elements are
 * mapped to {@link CustomComponents}, {@link ClassNames}, and {@link Styles}.
 *
 * Some elements are extended by flags and modifiers.
 */var c4;(function(e){/** The root component displaying the months and the navigation bar. */e["Root"]="root";/** The Chevron SVG element used by navigation buttons and dropdowns. */e["Chevron"]="chevron";/**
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
     */e["PreviousMonthButton"]="button_previous";/** The row containing the week. */e["Week"]="week";/** The group of row weeks in a month (`tbody`). */e["Weeks"]="weeks";/** The column header with the weekday. */e["Weekday"]="weekday";/** The row grouping the weekdays in the column headers. */e["Weekdays"]="weekdays";/** The cell containing the week number. */e["WeekNumber"]="week_number";/** The cell header of the week numbers column. */e["WeekNumberHeader"]="week_number_header";/** The dropdown with the years. */e["YearsDropdown"]="years_dropdown"})(c4||(c4={}));/** Enum representing flags for the {@link UI | UI.Day} element. */var c5;(function(e){/** The day is disabled. */e["disabled"]="disabled";/** The day is hidden. */e["hidden"]="hidden";/** The day is outside the current month. */e["outside"]="outside";/** The day is focused. */e["focused"]="focused";/** The day is today. */e["today"]="today"})(c5||(c5={}));/**
 * Enum representing selection states that can be applied to the
 * {@link UI | UI.Day} element in selection mode.
 */var c3;(function(e){/** The day is at the end of a selected range. */e["range_end"]="range_end";/** The day is at the middle of a selected range. */e["range_middle"]="range_middle";/** The day is at the start of a selected range. */e["range_start"]="range_start";/** The day is selected. */e["selected"]="selected"})(c3||(c3={}));/**
 * Enum representing different animation states for transitioning between
 * months.
 */var c8;(function(e){/** The entering weeks when they appear before the exiting month. */e["weeks_before_enter"]="weeks_before_enter";/** The exiting weeks when they disappear before the entering month. */e["weeks_before_exit"]="weeks_before_exit";/** The entering weeks when they appear after the exiting month. */e["weeks_after_enter"]="weeks_after_enter";/** The exiting weeks when they disappear after the entering month. */e["weeks_after_exit"]="weeks_after_exit";/** The entering caption when it appears after the exiting month. */e["caption_after_enter"]="caption_after_enter";/** The exiting caption when it disappears after the entering month. */e["caption_after_exit"]="caption_after_exit";/** The entering caption when it appears before the exiting month. */e["caption_before_enter"]="caption_before_enter";/** The exiting caption when it disappears before the entering month. */e["caption_before_exit"]="caption_before_exit"})(c8||(c8={}));// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/rangeIncludesDate.js
/**
 * Checks if a given date is within a specified date range.
 *
 * @since 9.0.0
 * @param range - The date range to check against.
 * @param date - The date to check.
 * @param excludeEnds - If `true`, the range's start and end dates are excluded.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the date is within the range, otherwise `false`.
 * @group Utilities
 */function c7(e,t,r=false,n=c2){let{from:i,to:o}=e;const{differenceInCalendarDays:a,isSameDay:s}=n;if(i&&o){const e=a(o,i)<0;if(e){[i,o]=[o,i]}const n=a(t,i)>=(r?1:0)&&a(o,t)>=(r?1:0);return n}if(!r&&o){return s(o,t)}if(!r&&i){return s(i,t)}return false}/**
 * @private
 * @deprecated Use {@link rangeIncludesDate} instead.
 */const c9=(e,t)=>c7(e,t,false,defaultDateLib);// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/typeguards.js
/**
 * Checks if the given value is of type {@link DateInterval}.
 *
 * @param matcher - The value to check.
 * @returns `true` if the value is a {@link DateInterval}, otherwise `false`.
 * @group Utilities
 */function de(e){return Boolean(e&&typeof e==="object"&&"before"in e&&"after"in e)}/**
 * Checks if the given value is of type {@link DateRange}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateRange}, otherwise `false`.
 * @group Utilities
 */function dt(e){return Boolean(e&&typeof e==="object"&&"from"in e)}/**
 * Checks if the given value is of type {@link DateAfter}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateAfter}, otherwise `false`.
 * @group Utilities
 */function dr(e){return Boolean(e&&typeof e==="object"&&"after"in e)}/**
 * Checks if the given value is of type {@link DateBefore}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DateBefore}, otherwise `false`.
 * @group Utilities
 */function dn(e){return Boolean(e&&typeof e==="object"&&"before"in e)}/**
 * Checks if the given value is of type {@link DayOfWeek}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a {@link DayOfWeek}, otherwise `false`.
 * @group Utilities
 */function di(e){return Boolean(e&&typeof e==="object"&&"dayOfWeek"in e)}/**
 * Checks if the given value is an array of valid dates.
 *
 * @private
 * @param value - The value to check.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the value is an array of valid dates, otherwise `false`.
 */function da(e,t){return Array.isArray(e)&&e.every(t.isDate)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/dateMatchModifiers.js
/**
 * Checks if a given date matches at least one of the specified {@link Matcher}.
 *
 * @param date - The date to check.
 * @param matchers - The matchers to check against.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the date matches any of the matchers, otherwise `false`.
 * @group Utilities
 */function ds(e,t,r=c2){const n=!Array.isArray(t)?[t]:t;const{isSameDay:i,differenceInCalendarDays:o,isAfter:a}=r;return n.some(t=>{if(typeof t==="boolean"){return t}if(r.isDate(t)){return i(e,t)}if(da(t,r)){return t.some(t=>i(e,t))}if(dt(t)){return c7(t,e,false,r)}if(di(t)){if(!Array.isArray(t.dayOfWeek)){return t.dayOfWeek===e.getDay()}return t.dayOfWeek.includes(e.getDay())}if(de(t)){const r=o(t.before,e);const n=o(t.after,e);const i=r>0;const s=n<0;const l=a(t.before,t.after);if(l){return s&&i}else{return i||s}}if(dr(t)){return o(e,t.after)>0}if(dn(t)){return o(t.before,e)>0}if(typeof t==="function"){return t(e)}return false})}/**
 * @private
 * @deprecated Use {@link dateMatchModifiers} instead.
 */const dl=/* unused pure expression or super */null&&ds;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/createGetModifiers.js
/**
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
 */function dc(e,t,r,n,i){const{disabled:o,hidden:a,modifiers:s,showOutsideDays:l,broadcastCalendar:c,today:d=i.today()}=t;const{isSameDay:u,isSameMonth:f,startOfMonth:p,isBefore:v,endOfMonth:h,isAfter:m}=i;const g=r&&p(r);const b=n&&h(n);const y={[c5.focused]:[],[c5.outside]:[],[c5.disabled]:[],[c5.hidden]:[],[c5.today]:[]};const _={};for(const t of e){const{date:e,displayMonth:r}=t;const n=Boolean(r&&!f(e,r));const p=Boolean(g&&v(e,g));const h=Boolean(b&&m(e,b));const w=Boolean(o&&ds(e,o,i));const x=Boolean(a&&ds(e,a,i))||p||h||// Broadcast calendar will show outside days as default
!c&&!l&&n||c&&l===false&&n;const k=u(e,d);if(n)y.outside.push(t);if(w)y.disabled.push(t);if(x)y.hidden.push(t);if(k)y.today.push(t);// Add custom modifiers
if(s){Object.keys(s).forEach(r=>{const n=s?.[r];const o=n?ds(e,n,i):false;if(!o)return;if(_[r]){_[r].push(t)}else{_[r]=[t]}})}}return e=>{// Initialize all the modifiers to false
const t={[c5.focused]:false,[c5.disabled]:false,[c5.hidden]:false,[c5.outside]:false,[c5.today]:false};const r={};// Find the modifiers for the given day
for(const r in y){const n=y[r];t[r]=n.some(t=>t===e)}for(const t in _){r[t]=_[t].some(t=>t===e)}return{...t,// custom modifiers should override all the previous ones
...r}}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getClassNamesForModifiers.js
/**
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
 */function dd(e,t,r={}){const n=Object.entries(e).filter(([,e])=>e===true).reduce((e,[n])=>{if(r[n]){e.push(r[n])}else if(t[c5[n]]){e.push(t[c5[n]])}else if(t[c3[n]]){e.push(t[c3[n]])}return e},[t[c4.Day]]);return n};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Button.js
/**
 * Render the button elements in the calendar.
 *
 * @private
 * @deprecated Use `PreviousMonthButton` or `@link NextMonthButton` instead.
 */function du(e){return h.createElement("button",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/CaptionLabel.js
/**
 * Render the label in the month caption.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function df(e){return h.createElement("span",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Chevron.js
/**
 * Render the chevron icon used in the navigation buttons and dropdowns.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dp(e){const{size:t=24,orientation:r="left",className:n}=e;return(// biome-ignore lint/a11y/noSvgWithoutTitle: handled by the parent component
h.createElement("svg",{className:n,width:t,height:t,viewBox:"0 0 24 24"},r==="up"&&h.createElement("polygon",{points:"6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28"}),r==="down"&&h.createElement("polygon",{points:"6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72"}),r==="left"&&h.createElement("polygon",{points:"16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20"}),r==="right"&&h.createElement("polygon",{points:"8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20"})))};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Day.js
/**
 * Render a grid cell for a specific day in the calendar.
 *
 * Handles interaction and focus for the day. If you only need to change the
 * content of the day cell, consider swapping the `DayButton` component
 * instead.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dv(e){const{day:t,modifiers:r,...n}=e;return h.createElement("td",{...n})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/DayButton.js
/**
 * Render a button for a specific day in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dh(e){const{day:t,modifiers:r,...n}=e;const i=h.useRef(null);h.useEffect(()=>{if(r.focused)i.current?.focus()},[r.focused]);return h.createElement("button",{ref:i,...n})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Dropdown.js
/**
 * Render a dropdown component for navigation in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dm(e){const{options:t,className:r,components:n,classNames:i,...o}=e;const a=[i[c4.Dropdown],r].join(" ");const s=t?.find(({value:e})=>e===o.value);return h.createElement("span",{"data-disabled":o.disabled,className:i[c4.DropdownRoot]},h.createElement(n.Select,{className:a,...o},t?.map(({value:e,label:t,disabled:r})=>h.createElement(n.Option,{key:e,value:e,disabled:r},t))),h.createElement("span",{className:i[c4.CaptionLabel],"aria-hidden":true},s?.label,h.createElement(n.Chevron,{orientation:"down",size:18,className:i[c4.Chevron]})))};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/DropdownNav.js
/**
 * Render the navigation dropdowns for the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dg(e){return h.createElement("div",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Footer.js
/**
 * Render the footer of the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function db(e){return h.createElement("div",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Month.js
/**
 * Render the grid with the weekday header row and the weeks for a specific
 * month.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dy(e){const{calendarMonth:t,displayIndex:r,...n}=e;return h.createElement("div",{...n},e.children)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/MonthCaption.js
/**
 * Render the caption for a month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function d_(e){const{calendarMonth:t,displayIndex:r,...n}=e;return h.createElement("div",{...n})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/MonthGrid.js
/**
 * Render the grid of days for a specific month.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dw(e){return h.createElement("table",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Months.js
/**
 * Render a container wrapping the month grids.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dx(e){return h.createElement("div",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/useDayPicker.js
/** @ignore */const dk=(0,h.createContext)(undefined);/**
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
 */function dA(){const e=(0,h.useContext)(dk);if(e===undefined){throw new Error("useDayPicker() must be used within a custom component.")}return e};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/MonthsDropdown.js
/**
 * Render a dropdown to navigate between months in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dY(e){const{components:t}=dA();return h.createElement(t.Dropdown,{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Nav.js
/**
 * Render the navigation toolbar with buttons to navigate between months.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dI(e){const{onPreviousClick:t,onNextClick:r,previousMonth:n,nextMonth:i,...o}=e;const{components:a,classNames:s,labels:{labelPrevious:l,labelNext:c}}=dA();const d=(0,h.useCallback)(e=>{if(i){r?.(e)}},[i,r]);const u=(0,h.useCallback)(e=>{if(n){t?.(e)}},[n,t]);return h.createElement("nav",{...o},h.createElement(a.PreviousMonthButton,{type:"button",className:s[c4.PreviousMonthButton],tabIndex:n?undefined:-1,"aria-disabled":n?undefined:true,"aria-label":l(n),onClick:u},h.createElement(a.Chevron,{disabled:n?undefined:true,className:s[c4.Chevron],orientation:"left"})),h.createElement(a.NextMonthButton,{type:"button",className:s[c4.NextMonthButton],tabIndex:i?undefined:-1,"aria-disabled":i?undefined:true,"aria-label":c(i),onClick:d},h.createElement(a.Chevron,{disabled:i?undefined:true,orientation:"right",className:s[c4.Chevron]})))};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/NextMonthButton.js
/**
 * Render the button to navigate to the next month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dT(e){const{components:t}=dA();return h.createElement(t.Button,{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Option.js
/**
 * Render an `option` element.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dD(e){return h.createElement("option",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/PreviousMonthButton.js
/**
 * Render the button to navigate to the previous month in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dM(e){const{components:t}=dA();return h.createElement(t.Button,{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Root.js
/**
 * Render the root element of the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dC(e){const{rootRef:t,...r}=e;return h.createElement("div",{...r,ref:t})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Select.js
/**
 * Render a `select` element.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dO(e){return h.createElement("select",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Week.js
/**
 * Render a table row representing a week in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dE(e){const{week:t,...r}=e;return h.createElement("tr",{...r})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Weekday.js
/**
 * Render a table header cell with the name of a weekday (e.g., "Mo", "Tu").
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dH(e){return h.createElement("th",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Weekdays.js
/**
 * Render the table row containing the weekday names.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dS(e){return h.createElement("thead",{"aria-hidden":true},h.createElement("tr",{...e}))};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/WeekNumber.js
/**
 * Render a table cell displaying the number of the week.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dF(e){const{week:t,...r}=e;return h.createElement("th",{...r})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/WeekNumberHeader.js
/**
 * Render the header cell for the week numbers column.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dL(e){return h.createElement("th",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/Weeks.js
/**
 * Render the container for the weeks in the month grid.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dN(e){return h.createElement("tbody",{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/YearsDropdown.js
/**
 * Render a dropdown to navigate between years in the calendar.
 *
 * @group Components
 * @see https://daypicker.dev/guides/custom-components
 */function dW(e){const{components:t}=dA();return h.createElement(t.Dropdown,{...e})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/components/custom-components.js
;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getComponents.js
/**
 * Merges custom components from the props with the default components.
 *
 * This function ensures that any custom components provided in the props
 * override the default components.
 *
 * @param customComponents The custom components provided in the DayPicker
 *   props.
 * @returns An object containing the merged components.
 */function dP(e){return{...n,...e}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getDataAttributes.js
/**
 * Extracts `data-` attributes from the DayPicker props.
 *
 * This function collects all `data-` attributes from the props and adds
 * additional attributes based on the DayPicker configuration.
 *
 * @param props The DayPicker props.
 * @returns An object containing the `data-` attributes.
 */function dR(e){const t={"data-mode":e.mode??undefined,"data-required":"required"in e?e.required:undefined,"data-multiple-months":e.numberOfMonths&&e.numberOfMonths>1||undefined,"data-week-numbers":e.showWeekNumber||undefined,"data-broadcast-calendar":e.broadcastCalendar||undefined,"data-nav-layout":e.navLayout||undefined};Object.entries(e).forEach(([e,r])=>{if(e.startsWith("data-")){t[e]=r}});return t};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getDefaultClassNames.js
/**
 * Returns the default class names for the UI elements.
 *
 * This function generates a mapping of default class names for various UI
 * elements, day flags, selection states, and animations.
 *
 * @returns An object containing the default class names.
 * @group Utilities
 */function dK(){const e={};for(const t in c4){e[c4[t]]=`rdp-${c4[t]}`}for(const t in c5){e[c5[t]]=`rdp-${c5[t]}`}for(const t in c3){e[c3[t]]=`rdp-${c3[t]}`}for(const t in c8){e[c8[t]]=`rdp-${c8[t]}`}return e};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatCaption.js
/**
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
 */function dj(e,t,r){const n=r??new c1(t);return n.formatMonthYear(e)}/**
 * @private
 * @deprecated Use {@link formatCaption} instead.
 * @group Formatters
 */const dB=dj;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatDay.js
/**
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
 */function dz(e,t,r){return(r??new c1(t)).format(e,"d")};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatMonthDropdown.js
/**
 * Formats the month for the dropdown option label.
 *
 * @defaultValue The localized full month name.
 * @param month The date representing the month.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted month name as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function dV(e,t=c2){return t.format(e,"LLLL")};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatWeekdayName.js
/**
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
 */function dU(e,t,r){return(r??new c1(t)).format(e,"cccccc")};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatWeekNumber.js
/**
 * Formats the week number.
 *
 * @defaultValue The week number as a string, with a leading zero for single-digit numbers.
 * @param weekNumber The week number to format.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted week number as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function dG(e,t=c2){if(e<10){return t.formatNumber(`0${e.toLocaleString()}`)}return t.formatNumber(`${e.toLocaleString()}`)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatWeekNumberHeader.js
/**
 * Formats the header for the week number column.
 *
 * @defaultValue An empty string `""`.
 * @returns The formatted week number header as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function dq(){return``};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/formatYearDropdown.js
/**
 * Formats the year for the dropdown option label.
 *
 * @param year The year to format.
 * @param dateLib The date library to use for formatting. Defaults to
 *   `defaultDateLib`.
 * @returns The formatted year as a string.
 * @group Formatters
 * @see https://daypicker.dev/docs/translation#custom-formatters
 */function dQ(e,t=c2){return t.format(e,"yyyy")}/**
 * @private
 * @deprecated Use `formatYearDropdown` instead.
 * @group Formatters
 */const d$=dQ;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/formatters/index.js
;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getFormatters.js
/**
 * Merges custom formatters from the props with the default formatters.
 *
 * @param customFormatters The custom formatters provided in the DayPicker
 *   props.
 * @returns The merged formatters object.
 */function dZ(e){if(e?.formatMonthCaption&&!e.formatCaption){e.formatCaption=e.formatMonthCaption}if(e?.formatYearCaption&&!e.formatYearDropdown){e.formatYearDropdown=e.formatYearCaption}return{...i,...e}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelDayButton.js
/**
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
 */function dX(e,t,r,n){let i=(n??new c1(r)).format(e,"PPPP");if(t.today)i=`Today, ${i}`;if(t.selected)i=`${i}, selected`;return i}/**
 * @ignore
 * @deprecated Use `labelDayButton` instead.
 */const dJ=dX;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelGrid.js
/**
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
 */function d0(e,t,r){const n=r??new c1(t);return n.formatMonthYear(e)}/**
 * @ignore
 * @deprecated Use {@link labelGrid} instead.
 */const d1=d0;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelGridcell.js
/**
 * Generates the label for a day grid cell when the calendar is not interactive.
 *
 * @param date - The date to format.
 * @param modifiers - Optional modifiers providing context for the day.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The label for the day grid cell.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d2(e,t,r,n){let i=(n??new c1(r)).format(e,"PPPP");if(t?.today){i=`Today, ${i}`}return i};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelMonthDropdown.js
/**
 * Generates the ARIA label for the months dropdown.
 *
 * @defaultValue `"Choose the Month"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the months dropdown.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d6(e){return"Choose the Month"};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelNav.js
/**
 * Generates the ARIA label for the navigation toolbar.
 *
 * @defaultValue `""`
 * @returns The ARIA label for the navigation toolbar.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d4(){return""};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelNext.js
const d5="Go to the Next Month";/**
 * Generates the ARIA label for the "next month" button.
 *
 * @defaultValue `"Go to the Next Month"`
 * @param month - The date representing the next month, or `undefined` if there
 *   is no next month.
 * @returns The ARIA label for the "next month" button.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d3(e,t){return d5};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelPrevious.js
/**
 * Generates the ARIA label for the "previous month" button.
 *
 * @defaultValue `"Go to the Previous Month"`
 * @param month - The date representing the previous month, or `undefined` if
 *   there is no previous month.
 * @returns The ARIA label for the "previous month" button.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d8(e){return"Go to the Previous Month"};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelWeekday.js
/**
 * Generates the ARIA label for a weekday column header.
 *
 * @defaultValue `"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"`
 * @param date - The date representing the weekday.
 * @param options - Optional configuration for the date formatting library.
 * @param dateLib - An optional instance of the date formatting library.
 * @returns The ARIA label for the weekday column header.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d7(e,t,r){return(r??new c1(t)).format(e,"cccc")};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelWeekNumber.js
/**
 * Generates the ARIA label for the week number cell (the first cell in a row).
 *
 * @defaultValue `Week ${weekNumber}`
 * @param weekNumber - The number of the week.
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the week number cell.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function d9(e,t){return`Week ${e}`};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelWeekNumberHeader.js
/**
 * Generates the ARIA label for the week number header element.
 *
 * @defaultValue `"Week Number"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the week number header.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function ue(e){return"Week Number"};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/labelYearDropdown.js
/**
 * Generates the ARIA label for the years dropdown.
 *
 * @defaultValue `"Choose the Year"`
 * @param options - Optional configuration for the date formatting library.
 * @returns The ARIA label for the years dropdown.
 * @group Labels
 * @see https://daypicker.dev/docs/translation#aria-labels
 */function ut(e){return"Choose the Year"};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/labels/index.js
;// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getLabels.js
const ur=(e,t,r)=>{if(t)return t;if(r){return typeof r==="function"?r:(...e)=>r}return e};/**
 * Merges custom labels from the props with the default labels.
 *
 * When available, uses the locale-provided translation for `labelNext`.
 *
 * @param customLabels The custom labels provided in the DayPicker props.
 * @param options Options from the date library, used to resolve locale
 *   translations.
 * @returns The merged labels object with locale-aware defaults.
 */function un(e,t){const r=t.locale?.labels??{};return{...o,...e??{},labelDayButton:ur(dX,e?.labelDayButton,r.labelDayButton),labelMonthDropdown:ur(d6,e?.labelMonthDropdown,r.labelMonthDropdown),labelNext:ur(d3,e?.labelNext,r.labelNext),labelPrevious:ur(d8,e?.labelPrevious,r.labelPrevious),labelWeekNumber:ur(d9,e?.labelWeekNumber,r.labelWeekNumber),labelYearDropdown:ur(ut,e?.labelYearDropdown,r.labelYearDropdown),labelGrid:ur(d0,e?.labelGrid,r.labelGrid),labelGridcell:ur(d2,e?.labelGridcell,r.labelGridcell),labelNav:ur(d4,e?.labelNav,r.labelNav),labelWeekNumberHeader:ur(ue,e?.labelWeekNumberHeader,r.labelWeekNumberHeader),labelWeekday:ur(d7,e?.labelWeekday,r.labelWeekday)}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getMonthOptions.js
/**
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
 */function ui(e,t,r,n,i){const{startOfMonth:o,startOfYear:a,endOfYear:s,eachMonthOfInterval:l,getMonth:c}=i;const d=l({start:a(e),end:s(e)});const u=d.map(e=>{const a=n.formatMonthDropdown(e,i);const s=c(e);const l=t&&e<o(t)||r&&e>o(r)||false;return{value:s,label:a,disabled:l}});return u};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getStyleForModifiers.js
/**
 * Returns the computed style for a day based on its modifiers.
 *
 * This function merges the base styles for the day with any styles associated
 * with active modifiers.
 *
 * @param dayModifiers The modifiers applied to the day.
 * @param styles The base styles for the calendar elements.
 * @param modifiersStyles The styles associated with specific modifiers.
 * @returns The computed style for the day.
 */function uo(e,t={},r={}){let n={...t?.[c4.Day]};Object.entries(e).filter(([,e])=>e===true).forEach(([e])=>{n={...n,...r?.[e]}});return n};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getWeekdays.js
/**
 * Generates a series of 7 days, starting from the beginning of the week, to use
 * for formatting weekday names (e.g., Monday, Tuesday, etc.).
 *
 * @param dateLib The date library to use for date manipulation.
 * @param ISOWeek Whether to use ISO week numbering (weeks start on Monday).
 * @param broadcastCalendar Whether to use the broadcast calendar (weeks start
 *   on Monday, but may include adjustments for broadcast-specific rules).
 * @returns An array of 7 dates representing the weekdays.
 */function ua(e,t,r,n){const i=n??e.today();const o=r?e.startOfBroadcastWeek(i,e):t?e.startOfISOWeek(i):e.startOfWeek(i);const a=[];for(let t=0;t<7;t++){const r=e.addDays(o,t);a.push(r)}return a};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getYearOptions.js
/**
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
 */function us(e,t,r,n,i=false){if(!e)return undefined;if(!t)return undefined;const{startOfYear:o,endOfYear:a,eachYearOfInterval:s,getYear:l}=n;const c=o(e);const d=a(t);const u=s({start:c,end:d});if(i)u.reverse();return u.map(e=>{const t=r.formatYearDropdown(e,n);return{value:l(e),label:t,disabled:false}})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/noonDateLib.js
/**
 * Creates `dateLib` overrides that keep all calendar math at noon in the target
 * time zone. This avoids second-level offset changes (e.g., historical zones
 * with +03:41:12) from pushing dates backward across midnight.
 */function ul(e,t={}){const{weekStartsOn:r,locale:n}=t;const i=r??n?.options?.weekStartsOn??0;// Keep all internal math anchored at noon in the target zone to avoid
// historical second-level offsets from crossing midnight.
const o=t=>{const r=typeof t==="number"||typeof t==="string"?new Date(t):t;return new l5(r.getFullYear(),r.getMonth(),r.getDate(),12,0,0,e)};// Convert a value into a host `Date` that represents the same calendar day
// as the target-zone noon. This is useful for helpers (e.g., date-fns week
// utilities) that expect local `Date` instances rather than `TZDate`s.
const a=e=>{const t=o(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate(),0,0,0,0)};return{today:()=>{return o(l5.tz(e))},newDate:(t,r,n)=>{return new l5(t,r,n,12,0,0,e)},startOfDay:e=>{return o(e)},startOfWeek:(e,t)=>{const r=o(e);const n=t?.weekStartsOn??i;const a=(r.getDay()-n+7)%7;r.setDate(r.getDate()-a);return r},startOfISOWeek:e=>{const t=o(e);const r=(t.getDay()-1+7)%7;t.setDate(t.getDate()-r);return t},startOfMonth:e=>{const t=o(e);t.setDate(1);return t},startOfYear:e=>{const t=o(e);t.setMonth(0,1);return t},endOfWeek:(e,t)=>{const r=o(e);const n=t?.weekStartsOn??i;const a=(n+6)%7;const s=(a-r.getDay()+7)%7;r.setDate(r.getDate()+s);return r},endOfISOWeek:e=>{const t=o(e);const r=(7-t.getDay())%7;t.setDate(t.getDate()+r);return t},endOfMonth:e=>{const t=o(e);t.setMonth(t.getMonth()+1,0);return t},endOfYear:e=>{const t=o(e);t.setMonth(11,31);return t},eachMonthOfInterval:t=>{const r=o(t.start);const n=o(t.end);const i=[];const a=new l5(r.getFullYear(),r.getMonth(),1,12,0,0,e);const s=n.getFullYear()*12+n.getMonth();while(a.getFullYear()*12+a.getMonth()<=s){i.push(new l5(a,e));a.setMonth(a.getMonth()+1,1)}return i},// Normalize to noon once before arithmetic (avoid DST/midnight edge cases),
// mutate the same TZDate, and return it.
addDays:(e,t)=>{const r=o(e);r.setDate(r.getDate()+t);return r},addWeeks:(e,t)=>{const r=o(e);r.setDate(r.getDate()+t*7);return r},addMonths:(e,t)=>{const r=o(e);r.setMonth(r.getMonth()+t);return r},addYears:(e,t)=>{const r=o(e);r.setFullYear(r.getFullYear()+t);return r},eachYearOfInterval:t=>{const r=o(t.start);const n=o(t.end);const i=[];const a=new l5(r.getFullYear(),0,1,12,0,0,e);while(a.getFullYear()<=n.getFullYear()){i.push(new l5(a,e));a.setFullYear(a.getFullYear()+1,0,1)}return i},getWeek:(e,t)=>{const r=a(e);return(0,cY/* .getWeek */.N)(r,{weekStartsOn:t?.weekStartsOn??i,firstWeekContainsDate:t?.firstWeekContainsDate??n?.options?.firstWeekContainsDate??1})},getISOWeek:e=>{const t=a(e);return(0,c_/* .getISOWeek */.s)(t)},differenceInCalendarDays:(e,t)=>{const r=a(e);const n=a(t);return(0,cn/* .differenceInCalendarDays */.m)(r,n)},differenceInCalendarMonths:(e,t)=>{const r=a(e);const n=a(t);return ci(r,n)}}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/useAnimation.js
const uc=e=>{if(e instanceof HTMLElement)return e;return null};const ud=e=>[...e.querySelectorAll("[data-animated-month]")??[]];const uu=e=>uc(e.querySelector("[data-animated-month]"));const uf=e=>uc(e.querySelector("[data-animated-caption]"));const up=e=>uc(e.querySelector("[data-animated-weeks]"));const uv=e=>uc(e.querySelector("[data-animated-nav]"));const uh=e=>uc(e.querySelector("[data-animated-weekdays]"));/**
 * Handles animations for transitioning between months in the DayPicker
 * component.
 *
 * @private
 * @param rootElRef - A reference to the root element of the DayPicker
 *   component.
 * @param enabled - Whether animations are enabled.
 * @param options - Configuration options for the animation, including class
 *   names, months, focused day, and the date utility library.
 */function um(e,t,{classNames:r,months:n,focused:i,dateLib:o}){const a=(0,h.useRef)(null);const s=(0,h.useRef)(n);const l=(0,h.useRef)(false);(0,h.useLayoutEffect)(()=>{// get previous months before updating the previous months ref
const c=s.current;// update previous months ref for next effect trigger
s.current=n;if(!t||!e.current||// safety check because the ref can be set to anything by consumers
!(e.current instanceof HTMLElement)||// validation required for the animation to work as expected
n.length===0||c.length===0||n.length!==c.length){return}const d=o.isSameMonth(n[0].date,c[0].date);const u=o.isAfter(n[0].date,c[0].date);const f=u?r[c8.caption_after_enter]:r[c8.caption_before_enter];const p=u?r[c8.weeks_after_enter]:r[c8.weeks_before_enter];// get previous root element snapshot before updating the snapshot ref
const v=a.current;// update snapshot for next effect trigger
const h=e.current.cloneNode(true);if(h instanceof HTMLElement){// if this effect is triggered while animating, we need to clean up the new root snapshot
// to put it in the same state as when not animating, to correctly animate the next month change
const e=ud(h);e.forEach(e=>{if(!(e instanceof HTMLElement))return;// remove the old month snapshots from the new root snapshot
const t=uu(e);if(t&&e.contains(t)){e.removeChild(t)}// remove animation classes from the new month snapshots
const r=uf(e);if(r){r.classList.remove(f)}const n=up(e);if(n){n.classList.remove(p)}});a.current=h}else{a.current=null}if(l.current||d||// skip animation if a day is focused because it can cause issues to the animation and is better for a11y
i){return}const m=v instanceof HTMLElement?ud(v):[];const g=ud(e.current);if(g?.every(e=>e instanceof HTMLElement)&&m&&m.every(e=>e instanceof HTMLElement)){l.current=true;const t=[];// set isolation to isolate to isolate the stacking context during animation
e.current.style.isolation="isolate";// set z-index to 1 to ensure the nav is clickable over the other elements being animated
const n=uv(e.current);if(n){n.style.zIndex="1"}g.forEach((i,o)=>{const a=m[o];if(!a){return}// animate new displayed month
i.style.position="relative";i.style.overflow="hidden";const s=uf(i);if(s){s.classList.add(f)}const c=up(i);if(c){c.classList.add(p)}// animate new displayed month end
const d=()=>{l.current=false;if(e.current){e.current.style.isolation=""}if(n){n.style.zIndex=""}if(s){s.classList.remove(f)}if(c){c.classList.remove(p)}i.style.position="";i.style.overflow="";if(i.contains(a)){i.removeChild(a)}};t.push(d);// animate old displayed month
a.style.pointerEvents="none";a.style.position="absolute";a.style.overflow="hidden";a.setAttribute("aria-hidden","true");// hide the weekdays container of the old month and only the new one
const v=uh(a);if(v){v.style.opacity="0"}const h=uf(a);if(h){h.classList.add(u?r[c8.caption_before_exit]:r[c8.caption_after_exit]);h.addEventListener("animationend",d)}const g=up(a);if(g){g.classList.add(u?r[c8.weeks_before_exit]:r[c8.weeks_after_exit])}i.insertBefore(a,i.firstChild)})}})};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getDates.js
/**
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
 */function ug(e,t,r,n){const i=e[0];const o=e[e.length-1];const{ISOWeek:a,fixedWeeks:s,broadcastCalendar:l}=r??{};const{addDays:c,differenceInCalendarDays:d,differenceInCalendarMonths:u,endOfBroadcastWeek:f,endOfISOWeek:p,endOfMonth:v,endOfWeek:h,isAfter:m,startOfBroadcastWeek:g,startOfISOWeek:b,startOfWeek:y}=n;const _=l?g(i,n):a?b(i):y(i);const w=l?f(o):a?p(v(o)):h(v(o));// If maxDate is set, clamp the grid to the end of that week.
const x=t&&(l?f(t):a?p(t):h(t));// Pick the earliest week end between the displayed months and the constraint.
const k=x&&m(w,x)?x:w;const A=d(k,_);const Y=u(o,i)+1;const I=[];for(let e=0;e<=A;e++){const t=c(_,e);I.push(t)}// If fixed weeks is enabled, add the extra dates to the array
const T=l?35:42;const D=T*Y;if(s&&I.length<D){const e=D-I.length;for(let t=0;t<e;t++){const e=c(I[I.length-1],1);I.push(e)}}return I};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getDays.js
/**
 * Returns all the days belonging to the calendar by merging the days in the
 * weeks for each month.
 *
 * @param calendarMonths The array of calendar months.
 * @returns An array of `CalendarDay` objects representing all the days in the
 *   calendar.
 */function ub(e){const t=[];return e.reduce((e,r)=>{const n=r.weeks.reduce((e,t)=>{return e.concat(t.days.slice())},t.slice());return e.concat(n.slice())},t.slice())};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getDisplayMonths.js
/**
 * Returns the months to display in the calendar.
 *
 * @param firstDisplayedMonth The first month currently displayed in the
 *   calendar.
 * @param calendarEndMonth The latest month the user can navigate to.
 * @param props The DayPicker props, including `numberOfMonths`.
 * @param dateLib The date library to use for date manipulation.
 * @returns An array of dates representing the months to display.
 */function uy(e,t,r,n){const{numberOfMonths:i=1}=r;const o=[];for(let r=0;r<i;r++){const i=n.addMonths(e,r);if(t&&i>t){break}o.push(i)}return o};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getInitialMonth.js
/**
 * Determines the initial month to display in the calendar based on the provided
 * props.
 *
 * This function calculates the starting month, considering constraints such as
 * `startMonth`, `endMonth`, and the number of months to display.
 *
 * @param props The DayPicker props, including navigation and date constraints.
 * @param dateLib The date library to use for date manipulation.
 * @returns The initial month to display.
 */function u_(e,t,r,n){const{month:i,defaultMonth:o,today:a=n.today(),numberOfMonths:s=1}=e;let l=i||o||a;const{differenceInCalendarMonths:c,addMonths:d,startOfMonth:u}=n;if(r&&c(r,l)<s-1){const e=-1*(s-1);l=d(r,e)}if(t&&c(l,t)<0){l=t}return u(l)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/classes/CalendarDay.js
/**
 * Represents a day displayed in the calendar.
 *
 * In DayPicker, a `CalendarDay` is a wrapper around a `Date` object that
 * provides additional information about the day, such as whether it belongs to
 * the displayed month.
 */class uw{constructor(e,t,r=c2){this.date=e;this.displayMonth=t;this.outside=Boolean(t&&!r.isSameMonth(e,t));this.dateLib=r;this.isoDate=r.format(e,"yyyy-MM-dd");this.displayMonthId=r.format(t,"yyyy-MM");this.dateMonthId=r.format(e,"yyyy-MM")}/**
     * Checks if this day is equal to another `CalendarDay`, considering both the
     * date and the displayed month.
     *
     * @param day The `CalendarDay` to compare with.
     * @returns `true` if the days are equal, otherwise `false`.
     */isEqualTo(e){return this.dateLib.isSameDay(e.date,this.date)&&this.dateLib.isSameMonth(e.displayMonth,this.displayMonth)}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/classes/CalendarWeek.js
/**
 * Represents a week in a calendar month.
 *
 * A `CalendarWeek` contains the days within the week and the week number.
 */class ux{constructor(e,t){this.days=t;this.weekNumber=e}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/classes/CalendarMonth.js
/**
 * Represents a month in a calendar year.
 *
 * A `CalendarMonth` contains the weeks within the month and the date of the
 * month.
 */class uk{constructor(e,t){this.date=e;this.weeks=t}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getMonths.js
/**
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
 */function uA(e,t,r,n){const{addDays:i,endOfBroadcastWeek:o,endOfISOWeek:a,endOfMonth:s,endOfWeek:l,getISOWeek:c,getWeek:d,startOfBroadcastWeek:u,startOfISOWeek:f,startOfWeek:p}=n;const v=e.reduce((e,v)=>{const h=r.broadcastCalendar?u(v,n):r.ISOWeek?f(v):p(v);const m=r.broadcastCalendar?o(v):r.ISOWeek?a(s(v)):l(s(v));/** The dates to display in the month. */const g=t.filter(e=>{return e>=h&&e<=m});const b=r.broadcastCalendar?35:42;if(r.fixedWeeks&&g.length<b){const e=t.filter(e=>{const t=b-g.length;return e>m&&e<=i(m,t)});g.push(...e)}const y=g.reduce((e,t)=>{const i=r.ISOWeek?c(t):d(t);const o=e.find(e=>e.weekNumber===i);const a=new uw(t,v,n);if(!o){e.push(new ux(i,[a]))}else{o.days.push(a)}return e},[]);const _=new uk(v,y);e.push(_);return e},[]);if(!r.reverseMonths){return v}else{return v.reverse()}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getNavMonth.js
/**
 * Returns the start and end months for calendar navigation.
 *
 * @param props The DayPicker props, including navigation and layout options.
 * @param dateLib The date library to use for date manipulation.
 * @returns A tuple containing the start and end months for navigation.
 */function uY(e,t){let{startMonth:r,endMonth:n}=e;const{startOfYear:i,startOfDay:o,startOfMonth:a,endOfMonth:s,addYears:l,endOfYear:c,newDate:d,today:u}=t;// Handle deprecated code
const{fromYear:f,toYear:p,fromMonth:v,toMonth:h}=e;if(!r&&v){r=v}if(!r&&f){r=t.newDate(f,0,1)}if(!n&&h){n=h}if(!n&&p){n=d(p,11,31)}const m=e.captionLayout==="dropdown"||e.captionLayout==="dropdown-years";if(r){r=a(r)}else if(f){r=d(f,0,1)}else if(!r&&m){r=i(l(e.today??u(),-100))}if(n){n=s(n)}else if(p){n=d(p,11,31)}else if(!n&&m){n=c(e.today??u())}return[r?o(r):r,n?o(n):n]};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getNextMonth.js
/**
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
 */function uI(e,t,r,n){if(r.disableNavigation){return undefined}const{pagedNavigation:i,numberOfMonths:o=1}=r;const{startOfMonth:a,addMonths:s,differenceInCalendarMonths:l}=n;const c=i?o:1;const d=a(e);if(!t){return s(d,c)}const u=l(t,e);if(u<o){return undefined}return s(d,c)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getPreviousMonth.js
/**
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
 */function uT(e,t,r,n){if(r.disableNavigation){return undefined}const{pagedNavigation:i,numberOfMonths:o}=r;const{startOfMonth:a,addMonths:s,differenceInCalendarMonths:l}=n;const c=i?o??1:1;const d=a(e);if(!t){return s(d,-c)}const u=l(d,t);if(u<=0){return undefined}return s(d,-c)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getWeeks.js
/**
 * Returns an array of calendar weeks from an array of calendar months.
 *
 * @param months The array of calendar months.
 * @returns An array of calendar weeks.
 */function uD(e){const t=[];return e.reduce((e,t)=>{return e.concat(t.weeks.slice())},t.slice())};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/useControlledValue.js
/**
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
 */function uM(e,t){const[r,n]=(0,h.useState)(e);const i=t===undefined?r:t;return[i,n]};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/useCalendar.js
/**
 * Provides the calendar object to work with the calendar in custom components.
 *
 * @private
 * @param props - The DayPicker props related to calendar configuration.
 * @param dateLib - The date utility library instance.
 * @returns The calendar object containing displayed days, weeks, months, and
 *   navigation methods.
 */function uC(e,t){const[r,n]=uY(e,t);const{startOfMonth:i,endOfMonth:o}=t;const a=u_(e,r,n,t);const[s,l]=uM(a,// initialMonth is always computed from props.month if provided
e.month?a:undefined);// biome-ignore lint/correctness/useExhaustiveDependencies: change the initial month when the time zone changes.
(0,h.useEffect)(()=>{const i=u_(e,r,n,t);l(i)},[e.timeZone]);/** The months displayed in the calendar. */// biome-ignore lint/correctness/useExhaustiveDependencies: We want to recompute only when specific props change.
const{months:c,weeks:d,days:u,previousMonth:f,nextMonth:p}=(0,h.useMemo)(()=>{const i=uy(s,n,{numberOfMonths:e.numberOfMonths},t);const a=ug(i,e.endMonth?o(e.endMonth):undefined,{ISOWeek:e.ISOWeek,fixedWeeks:e.fixedWeeks,broadcastCalendar:e.broadcastCalendar},t);const l=uA(i,a,{broadcastCalendar:e.broadcastCalendar,fixedWeeks:e.fixedWeeks,ISOWeek:e.ISOWeek,reverseMonths:e.reverseMonths},t);const c=uD(l);const d=ub(l);const u=uT(s,r,e,t);const f=uI(s,n,e,t);return{months:l,weeks:c,days:d,previousMonth:u,nextMonth:f}},[t,s.getTime(),n?.getTime(),r?.getTime(),e.disableNavigation,e.broadcastCalendar,e.endMonth?.getTime(),e.fixedWeeks,e.ISOWeek,e.numberOfMonths,e.pagedNavigation,e.reverseMonths]);const{disableNavigation:v,onMonthChange:m}=e;const g=e=>d.some(t=>t.days.some(t=>t.isEqualTo(e)));const b=e=>{if(v){return}let t=i(e);// if month is before start, use the first month instead
if(r&&t<i(r)){t=i(r)}// if month is after endMonth, use the last month instead
if(n&&t>i(n)){t=i(n)}l(t);m?.(t)};const y=e=>{// is this check necessary?
if(g(e)){return}b(e.date)};const _={months:c,weeks:d,days:u,navStart:r,navEnd:n,previousMonth:f,nextMonth:p,goToMonth:b,goToDay:y};return _};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/calculateFocusTarget.js
var uO;(function(e){e[e["Today"]=0]="Today";e[e["Selected"]=1]="Selected";e[e["LastFocused"]=2]="LastFocused";e[e["FocusedModifier"]=3]="FocusedModifier"})(uO||(uO={}));/**
 * Determines if a day is focusable based on its modifiers.
 *
 * A day is considered focusable if it is not disabled, hidden, or outside the
 * displayed month.
 *
 * @param modifiers The modifiers applied to the day.
 * @returns `true` if the day is focusable, otherwise `false`.
 */function uE(e){return!e[c5.disabled]&&!e[c5.hidden]&&!e[c5.outside]}/**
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
 */function uH(e,t,r,n){let i;let o=-1;for(const a of e){const e=t(a);if(uE(e)){if(e[c5.focused]&&o<uO.FocusedModifier){i=a;o=uO.FocusedModifier}else if(n?.isEqualTo(a)&&o<uO.LastFocused){i=a;o=uO.LastFocused}else if(r(a.date)&&o<uO.Selected){i=a;o=uO.Selected}else if(e[c5.today]&&o<uO.Today){i=a;o=uO.Today}}}if(!i){// Return the first day that is focusable
i=e.find(e=>uE(t(e)))}return i};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getFocusableDate.js
/**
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
 */function uS(e,t,r,n,i,o,a){const{ISOWeek:s,broadcastCalendar:l}=o;const{addDays:c,addMonths:d,addWeeks:u,addYears:f,endOfBroadcastWeek:p,endOfISOWeek:v,endOfWeek:h,max:m,min:g,startOfBroadcastWeek:b,startOfISOWeek:y,startOfWeek:_}=a;const w={day:c,week:u,month:d,year:f,startOfWeek:e=>l?b(e,a):s?y(e):_(e),endOfWeek:e=>l?p(e):s?v(e):h(e)};let x=w[e](r,t==="after"?1:-1);if(t==="before"&&n){x=m([n,x])}else if(t==="after"&&i){x=g([i,x])}return x};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/helpers/getNextFocus.js
/**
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
 */function uF(e,t,r,n,i,o,a,s=0){if(s>365){// Limit the recursion to 365 attempts
return undefined}const l=uS(e,t,r.date,n,i,o,a);const c=Boolean(o.disabled&&ds(l,o.disabled,a));const d=Boolean(o.hidden&&ds(l,o.hidden,a));const u=l;const f=new uw(l,u,a);if(!c&&!d){return f}// Recursively attempt to find the next focusable date
return uF(e,t,f,n,i,o,a,s+1)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/useFocus.js
/**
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
 */function uL(e,t,r,n,i){const{autoFocus:o}=e;const[a,s]=(0,h.useState)();const l=uH(t.days,r,n||(()=>false),a);const[c,d]=(0,h.useState)(o?l:undefined);const u=()=>{s(c);d(undefined)};const f=(r,n)=>{if(!c)return;const o=uF(r,n,c,t.navStart,t.navEnd,e,i);if(!o)return;if(e.disableNavigation){const e=t.days.some(e=>e.isEqualTo(o));if(!e){return}}t.goToDay(o);d(o)};const p=e=>{return Boolean(l?.isEqualTo(e))};const v={isFocusTarget:p,setFocused:d,focused:c,blur:u,moveFocus:f};return v};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/selection/useMulti.js
/**
 * Hook to manage multiple-date selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected dates, a function to select dates,
 *   and a function to check if a date is selected.
 */function uN(e,t){const{selected:r,required:n,onSelect:i}=e;const[o,a]=uM(r,i?r:undefined);const s=!i?o:r;const{isSameDay:l}=t;const c=e=>{return s?.some(t=>l(t,e))??false};const{min:d,max:u}=e;const f=(e,t,r)=>{let o=[...s??[]];if(c(e)){if(s?.length===d){// Min value reached, do nothing
return}if(n&&s?.length===1){// Required value already selected do nothing
return}o=s?.filter(t=>!l(t,e))}else{if(s?.length===u){// Max value reached, reset the selection to date
o=[e]}else{// Add the date to the selection
o=[...o,e]}}if(!i){a(o)}i?.(o,e,t,r);return o};return{selected:s,select:f,isSelected:c}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/addToRange.js
/**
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
 */function uW(e,t,r=0,n=0,i=false,o=c2){const{from:a,to:s}=t||{};const{isSameDay:l,isAfter:c,isBefore:d}=o;let u;if(!a&&!s){// the range is empty, add the date
u={from:e,to:r>0?undefined:e}}else if(a&&!s){// adding date to an incomplete range
if(l(a,e)){// adding a date equal to the start of the range
if(r===0){u={from:a,to:e}}else if(i){u={from:a,to:undefined}}else{u=undefined}}else if(d(e,a)){// adding a date before the start of the range
u={from:e,to:a}}else{// adding a date after the start of the range
u={from:a,to:e}}}else if(a&&s){// adding date to a complete range
if(l(a,e)&&l(s,e)){// adding a date that is equal to both start and end of the range
if(i){u={from:a,to:s}}else{u=undefined}}else if(l(a,e)){// adding a date equal to the the start of the range
u={from:a,to:r>0?undefined:e}}else if(l(s,e)){// adding a dare equal to the end of the range
u={from:e,to:r>0?undefined:e}}else if(d(e,a)){// adding a date before the start of the range
u={from:e,to:s}}else if(c(e,a)){// adding a date after the start of the range
u={from:a,to:e}}else if(c(e,s)){// adding a date after the end of the range
u={from:a,to:e}}else{throw new Error("Invalid range")}}// check for min / max
if(u?.from&&u?.to){const t=o.differenceInCalendarDays(u.to,u.from);if(n>0&&t>n){u={from:e,to:undefined}}else if(r>1&&t<r){u={from:e,to:undefined}}}return u};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/rangeContainsDayOfWeek.js
/**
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
 */function uP(e,t,r=c2){const n=!Array.isArray(t)?[t]:t;let i=e.from;const o=r.differenceInCalendarDays(e.to,e.from);// iterate at maximum one week or the total days if the range is shorter than one week
const a=Math.min(o,6);for(let e=0;e<=a;e++){if(n.includes(i.getDay())){return true}i=r.addDays(i,1)}return false};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/rangeOverlaps.js
/**
 * Determines if two date ranges overlap.
 *
 * @since 9.2.2
 * @param rangeLeft - The first date range.
 * @param rangeRight - The second date range.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the ranges overlap, otherwise `false`.
 * @group Utilities
 */function uR(e,t,r=c2){return c7(e,t.from,false,r)||c7(e,t.to,false,r)||c7(t,e.from,false,r)||c7(t,e.to,false,r)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/rangeContainsModifiers.js
/**
 * Checks if a date range contains dates that match the given modifiers.
 *
 * @since 9.2.2
 * @param range - The date range to check.
 * @param modifiers - The modifiers to match against.
 * @param dateLib - The date utility library instance.
 * @returns `true` if the range contains matching dates, otherwise `false`.
 * @group Utilities
 */function uK(e,t,r=c2){const n=Array.isArray(t)?t:[t];// Defer function matchers evaluation as they are the least performant.
const i=n.filter(e=>typeof e!=="function");const o=i.some(t=>{if(typeof t==="boolean")return t;if(r.isDate(t)){return c7(e,t,false,r)}if(da(t,r)){return t.some(t=>c7(e,t,false,r))}if(dt(t)){if(t.from&&t.to){return uR(e,{from:t.from,to:t.to},r)}return false}if(di(t)){return uP(e,t.dayOfWeek,r)}if(de(t)){const n=r.isAfter(t.before,t.after);if(n){return uR(e,{from:r.addDays(t.after,1),to:r.addDays(t.before,-1)},r)}return ds(e.from,t,r)||ds(e.to,t,r)}if(dr(t)||dn(t)){return ds(e.from,t,r)||ds(e.to,t,r)}return false});if(o){return true}const a=n.filter(e=>typeof e==="function");if(a.length){let t=e.from;const n=r.differenceInCalendarDays(e.to,e.from);for(let e=0;e<=n;e++){if(a.some(e=>e(t))){return true}t=r.addDays(t,1)}}return false};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/selection/useRange.js
/**
 * Hook to manage range selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected range, a function to select a
 *   range, and a function to check if a date is within the range.
 */function uj(e,t){const{disabled:r,excludeDisabled:n,resetOnSelect:i,selected:o,required:a,onSelect:s}=e;const[l,c]=uM(o,s?o:undefined);const d=!s?l:o;const u=e=>d&&c7(d,e,false,t);const f=(o,l,u)=>{const{min:f,max:p}=e;let v;if(o){const e=d?.from;const r=d?.to;const n=!!e&&!!r;const s=!!e&&!!r&&t.isSameDay(e,r)&&t.isSameDay(o,e);if(i&&(n||!d?.from)){if(!a&&s){v=undefined}else{v={from:o,to:undefined}}}else{v=uW(o,d,f,p,a,t)}}if(n&&r&&v?.from&&v.to){if(uK({from:v.from,to:v.to},r,t)){// if a disabled days is found, the range is reset
v.from=o;v.to=undefined}}if(!s){c(v)}s?.(v,o,l,u);return v};return{selected:d,select:f,isSelected:u}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/selection/useSingle.js
/**
 * Hook to manage single-date selection in the DayPicker component.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns An object containing the selected date, a function to select a date,
 *   and a function to check if a date is selected.
 */function uB(e,t){const{selected:r,required:n,onSelect:i}=e;const[o,a]=uM(r,i?r:undefined);const s=!i?o:r;const{isSameDay:l}=t;const c=e=>{return s?l(s,e):false};const d=(e,t,r)=>{let o=e;if(!n&&s&&s&&l(e,s)){// If the date is the same, clear the selection.
o=undefined}if(!i){a(o)}if(n){i?.(o,e,t,r)}else{i?.(o,e,t,r)}return o};return{selected:s,select:d,isSelected:c}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/useSelection.js
/**
 * Determines the appropriate selection hook to use based on the selection mode
 * and returns the corresponding selection object.
 *
 * @template T - The type of DayPicker props.
 * @param props - The DayPicker props.
 * @param dateLib - The date utility library instance.
 * @returns The selection object for the specified mode, or `undefined` if no
 *   mode is set.
 */function uz(e,t){const r=uB(e,t);const n=uN(e,t);const i=uj(e,t);switch(e.mode){case"single":return r;case"multiple":return n;case"range":return i;default:return undefined}};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/toTimeZone.js
/**
 * Convert a {@link Date} or {@link TZDate} instance to the given time zone.
 * Reuses the same instance when it is already a {@link TZDate} using the target
 * time zone to avoid extra allocations.
 */function uV(e,t){if(e instanceof l5&&e.timeZone===t){return e}return new l5(e,t)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/utils/convertMatchersToTimeZone.js
function uU(e,t,r){if(!r)return uV(e,t);const n=uV(e,t);const i=new l5(n.getFullYear(),n.getMonth(),n.getDate(),12,0,0,t);return new Date(i.getTime())}function uG(e,t,r){if(typeof e==="boolean"||typeof e==="function"){return e}if(e instanceof Date){return uU(e,t,r)}if(Array.isArray(e)){return e.map(e=>e instanceof Date?uU(e,t,r):e)}if(dt(e)){return{...e,from:e.from?uV(e.from,t):e.from,to:e.to?uV(e.to,t):e.to}}if(de(e)){return{before:uU(e.before,t,r),after:uU(e.after,t,r)}}if(dr(e)){return{after:uU(e.after,t,r)}}if(dn(e)){return{before:uU(e.before,t,r)}}return e}/**
 * Convert any {@link Matcher} or array of matchers to the specified time zone.
 *
 * @param matchers - The matcher or matchers to convert.
 * @param timeZone - The target IANA time zone.
 * @returns The converted matcher(s).
 * @group Utilities
 */function uq(e,t,r){if(!e){return e}if(Array.isArray(e)){return e.map(e=>uG(e,t,r))}return uG(e,t,r)};// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/dist/esm/DayPicker.js
/**
 * Renders the DayPicker calendar component.
 *
 * @param initialProps - The props for the DayPicker component.
 * @returns The rendered DayPicker component.
 * @group DayPicker
 * @see https://daypicker.dev
 */function uQ(e){let t=e;const r=t.timeZone;if(r){t={...e,timeZone:r};if(t.today){t.today=uV(t.today,r)}if(t.month){t.month=uV(t.month,r)}if(t.defaultMonth){t.defaultMonth=uV(t.defaultMonth,r)}if(t.startMonth){t.startMonth=uV(t.startMonth,r)}if(t.endMonth){t.endMonth=uV(t.endMonth,r)}if(t.mode==="single"&&t.selected){t.selected=uV(t.selected,r)}else if(t.mode==="multiple"&&t.selected){t.selected=t.selected?.map(e=>uV(e,r))}else if(t.mode==="range"&&t.selected){t.selected={from:t.selected.from?uV(t.selected.from,r):t.selected.from,to:t.selected.to?uV(t.selected.to,r):t.selected.to}}if(t.disabled!==undefined){t.disabled=uq(t.disabled,r)}if(t.hidden!==undefined){t.hidden=uq(t.hidden,r)}if(t.modifiers){const e={};Object.keys(t.modifiers).forEach(n=>{e[n]=uq(t.modifiers?.[n],r)});t.modifiers=e}}const{components:n,formatters:i,labels:o,dateLib:a,locale:s,classNames:l}=(0,h.useMemo)(()=>{const e={...lz,...t.locale};const r=t.broadcastCalendar?1:t.weekStartsOn;const n=t.noonSafe&&t.timeZone?ul(t.timeZone,{weekStartsOn:r,locale:e}):undefined;const i=t.dateLib&&n?{...n,...t.dateLib}:t.dateLib??n;const o=new c1({locale:e,weekStartsOn:r,firstWeekContainsDate:t.firstWeekContainsDate,useAdditionalWeekYearTokens:t.useAdditionalWeekYearTokens,useAdditionalDayOfYearTokens:t.useAdditionalDayOfYearTokens,timeZone:t.timeZone,numerals:t.numerals},i);return{dateLib:o,components:dP(t.components),formatters:dZ(t.formatters),labels:un(t.labels,o.options),locale:e,classNames:{...dK(),...t.classNames}}},[t.locale,t.broadcastCalendar,t.weekStartsOn,t.firstWeekContainsDate,t.useAdditionalWeekYearTokens,t.useAdditionalDayOfYearTokens,t.timeZone,t.numerals,t.dateLib,t.noonSafe,t.components,t.formatters,t.labels,t.classNames]);if(!t.today){t={...t,today:a.today()}}const{captionLayout:c,mode:d,navLayout:u,numberOfMonths:f=1,onDayBlur:p,onDayClick:v,onDayFocus:m,onDayKeyDown:g,onDayMouseEnter:b,onDayMouseLeave:y,onNextClick:_,onPrevClick:w,showWeekNumber:x,styles:k}=t;const{formatCaption:A,formatDay:Y,formatMonthDropdown:I,formatWeekNumber:T,formatWeekNumberHeader:D,formatWeekdayName:M,formatYearDropdown:C}=i;const O=uC(t,a);const{days:E,months:H,navStart:S,navEnd:F,previousMonth:L,nextMonth:N,goToMonth:W}=O;const P=dc(E,t,S,F,a);const{isSelected:R,select:K,selected:j}=uz(t,a)??{};const{blur:B,focused:z,isFocusTarget:V,moveFocus:U,setFocused:G}=uL(t,O,P,R??(()=>false),a);const{labelDayButton:q,labelGridcell:Q,labelGrid:$,labelMonthDropdown:Z,labelNav:X,labelPrevious:J,labelNext:ee,labelWeekday:et,labelWeekNumber:er,labelWeekNumberHeader:en,labelYearDropdown:ei}=o;const eo=(0,h.useMemo)(()=>ua(a,t.ISOWeek,t.broadcastCalendar,t.today),[a,t.ISOWeek,t.broadcastCalendar,t.today]);const ea=d!==undefined||v!==undefined;const es=(0,h.useCallback)(()=>{if(!L)return;W(L);w?.(L)},[L,W,w]);const el=(0,h.useCallback)(()=>{if(!N)return;W(N);_?.(N)},[W,N,_]);const ec=(0,h.useCallback)((e,t)=>r=>{r.preventDefault();r.stopPropagation();G(e);if(t.disabled){return}K?.(e.date,t,r);v?.(e.date,t,r)},[K,v,G]);const ed=(0,h.useCallback)((e,t)=>r=>{G(e);m?.(e.date,t,r)},[m,G]);const eu=(0,h.useCallback)((e,t)=>r=>{B();p?.(e.date,t,r)},[B,p]);const ef=(0,h.useCallback)((e,r)=>n=>{const i={ArrowLeft:[n.shiftKey?"month":"day",t.dir==="rtl"?"after":"before"],ArrowRight:[n.shiftKey?"month":"day",t.dir==="rtl"?"before":"after"],ArrowDown:[n.shiftKey?"year":"week","after"],ArrowUp:[n.shiftKey?"year":"week","before"],PageUp:[n.shiftKey?"year":"month","before"],PageDown:[n.shiftKey?"year":"month","after"],Home:["startOfWeek","before"],End:["endOfWeek","after"]};if(i[n.key]){n.preventDefault();n.stopPropagation();const[e,t]=i[n.key];U(e,t)}g?.(e.date,r,n)},[U,g,t.dir]);const ep=(0,h.useCallback)((e,t)=>r=>{b?.(e.date,t,r)},[b]);const ev=(0,h.useCallback)((e,t)=>r=>{y?.(e.date,t,r)},[y]);const eh=(0,h.useCallback)(e=>t=>{const r=Number(t.target.value);const n=a.setMonth(a.startOfMonth(e),r);W(n)},[a,W]);const em=(0,h.useCallback)(e=>t=>{const r=Number(t.target.value);const n=a.setYear(a.startOfMonth(e),r);W(n)},[a,W]);const{className:eg,style:eb}=(0,h.useMemo)(()=>({className:[l[c4.Root],t.className].filter(Boolean).join(" "),style:{...k?.[c4.Root],...t.style}}),[l,t.className,t.style,k]);const ey=dR(t);const e_=(0,h.useRef)(null);um(e_,Boolean(t.animate),{classNames:l,months:H,focused:z,dateLib:a});const ew={dayPickerProps:t,selected:j,select:K,isSelected:R,months:H,nextMonth:N,previousMonth:L,goToMonth:W,getModifiers:P,components:n,classNames:l,styles:k,labels:o,formatters:i};return h.createElement(dk.Provider,{value:ew},h.createElement(n.Root,{rootRef:t.animate?e_:undefined,className:eg,style:eb,dir:t.dir,id:t.id,lang:t.lang??s.code,nonce:t.nonce,title:t.title,role:t.role,"aria-label":t["aria-label"],"aria-labelledby":t["aria-labelledby"],...ey},h.createElement(n.Months,{className:l[c4.Months],style:k?.[c4.Months]},!t.hideNavigation&&!u&&h.createElement(n.Nav,{"data-animated-nav":t.animate?"true":undefined,className:l[c4.Nav],style:k?.[c4.Nav],"aria-label":X(),onPreviousClick:es,onNextClick:el,previousMonth:L,nextMonth:N}),H.map((e,r)=>{return h.createElement(n.Month,{"data-animated-month":t.animate?"true":undefined,className:l[c4.Month],style:k?.[c4.Month],// biome-ignore lint/suspicious/noArrayIndexKey: breaks animation
key:r,displayIndex:r,calendarMonth:e},u==="around"&&!t.hideNavigation&&r===0&&h.createElement(n.PreviousMonthButton,{type:"button",className:l[c4.PreviousMonthButton],tabIndex:L?undefined:-1,"aria-disabled":L?undefined:true,"aria-label":J(L),onClick:es,"data-animated-button":t.animate?"true":undefined},h.createElement(n.Chevron,{disabled:L?undefined:true,className:l[c4.Chevron],orientation:t.dir==="rtl"?"right":"left"})),h.createElement(n.MonthCaption,{"data-animated-caption":t.animate?"true":undefined,className:l[c4.MonthCaption],style:k?.[c4.MonthCaption],calendarMonth:e,displayIndex:r},c?.startsWith("dropdown")?h.createElement(n.DropdownNav,{className:l[c4.Dropdowns],style:k?.[c4.Dropdowns]},(()=>{const r=c==="dropdown"||c==="dropdown-months"?h.createElement(n.MonthsDropdown,{key:"month",className:l[c4.MonthsDropdown],"aria-label":Z(),classNames:l,components:n,disabled:Boolean(t.disableNavigation),onChange:eh(e.date),options:ui(e.date,S,F,i,a),style:k?.[c4.Dropdown],value:a.getMonth(e.date)}):h.createElement("span",{key:"month"},I(e.date,a));const o=c==="dropdown"||c==="dropdown-years"?h.createElement(n.YearsDropdown,{key:"year",className:l[c4.YearsDropdown],"aria-label":ei(a.options),classNames:l,components:n,disabled:Boolean(t.disableNavigation),onChange:em(e.date),options:us(S,F,i,a,Boolean(t.reverseYears)),style:k?.[c4.Dropdown],value:a.getYear(e.date)}):h.createElement("span",{key:"year"},C(e.date,a));const s=a.getMonthYearOrder()==="year-first"?[o,r]:[r,o];return s})(),h.createElement("span",{role:"status","aria-live":"polite",style:{border:0,clip:"rect(0 0 0 0)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap",wordWrap:"normal"}},A(e.date,a.options,a))):h.createElement(n.CaptionLabel,{className:l[c4.CaptionLabel],role:"status","aria-live":"polite"},A(e.date,a.options,a))),u==="around"&&!t.hideNavigation&&r===f-1&&h.createElement(n.NextMonthButton,{type:"button",className:l[c4.NextMonthButton],tabIndex:N?undefined:-1,"aria-disabled":N?undefined:true,"aria-label":ee(N),onClick:el,"data-animated-button":t.animate?"true":undefined},h.createElement(n.Chevron,{disabled:N?undefined:true,className:l[c4.Chevron],orientation:t.dir==="rtl"?"left":"right"})),r===f-1&&u==="after"&&!t.hideNavigation&&h.createElement(n.Nav,{"data-animated-nav":t.animate?"true":undefined,className:l[c4.Nav],style:k?.[c4.Nav],"aria-label":X(),onPreviousClick:es,onNextClick:el,previousMonth:L,nextMonth:N}),h.createElement(n.MonthGrid,{role:"grid","aria-multiselectable":d==="multiple"||d==="range","aria-label":$(e.date,a.options,a)||undefined,className:l[c4.MonthGrid],style:k?.[c4.MonthGrid]},!t.hideWeekdays&&h.createElement(n.Weekdays,{"data-animated-weekdays":t.animate?"true":undefined,className:l[c4.Weekdays],style:k?.[c4.Weekdays]},x&&h.createElement(n.WeekNumberHeader,{"aria-label":en(a.options),className:l[c4.WeekNumberHeader],style:k?.[c4.WeekNumberHeader],scope:"col"},D()),eo.map(e=>h.createElement(n.Weekday,{"aria-label":et(e,a.options,a),className:l[c4.Weekday],key:String(e),style:k?.[c4.Weekday],scope:"col"},M(e,a.options,a)))),h.createElement(n.Weeks,{"data-animated-weeks":t.animate?"true":undefined,className:l[c4.Weeks],style:k?.[c4.Weeks]},e.weeks.map(e=>{return h.createElement(n.Week,{className:l[c4.Week],key:e.weekNumber,style:k?.[c4.Week],week:e},x&&h.createElement(n.WeekNumber,{week:e,style:k?.[c4.WeekNumber],"aria-label":er(e.weekNumber,{locale:s}),className:l[c4.WeekNumber],scope:"row",role:"rowheader"},T(e.weekNumber,a)),e.days.map(e=>{const{date:r}=e;const i=P(e);i[c5.focused]=!i.hidden&&Boolean(z?.isEqualTo(e));i[c3.selected]=R?.(r)||i.selected;if(dt(j)){// add range modifiers
const{from:e,to:t}=j;i[c3.range_start]=Boolean(e&&t&&a.isSameDay(r,e));i[c3.range_end]=Boolean(e&&t&&a.isSameDay(r,t));i[c3.range_middle]=c7(j,r,true,a)}const o=uo(i,k,t.modifiersStyles);const s=dd(i,l,t.modifiersClassNames);const c=!ea&&!i.hidden?Q(r,i,a.options,a):undefined;return h.createElement(n.Day,{key:`${e.isoDate}_${e.displayMonthId}`,day:e,modifiers:i,className:s.join(" "),style:o,role:"gridcell","aria-selected":i.selected||undefined,"aria-label":c,"data-day":e.isoDate,"data-month":e.outside?e.dateMonthId:undefined,"data-selected":i.selected||undefined,"data-disabled":i.disabled||undefined,"data-hidden":i.hidden||undefined,"data-outside":e.outside||undefined,"data-focused":i.focused||undefined,"data-today":i.today||undefined},!i.hidden&&ea?h.createElement(n.DayButton,{className:l[c4.DayButton],style:k?.[c4.DayButton],type:"button",day:e,modifiers:i,disabled:!i.focused&&i.disabled||undefined,"aria-disabled":i.focused&&i.disabled||undefined,tabIndex:V(e)?0:-1,"aria-label":q(r,i,a.options,a),onClick:ec(e,i),onBlur:eu(e,i),onFocus:ed(e,i),onKeyDown:ef(e,i),onMouseEnter:ep(e,i),onMouseLeave:ev(e,i)},Y(r,a.options,a)):!i.hidden&&Y(e.date,a.options,a))}))}))))})),t.footer&&h.createElement(n.Footer,{className:l[c4.Footer],style:k?.[c4.Footer],role:"status","aria-live":"polite"},t.footer)))};// CONCATENATED MODULE: ./assets/src/js/v3/shared/hooks/usePrefersReducedMotion.ts
var u$="data-tutor-motion";var uZ=()=>{if(typeof document==="undefined"){return null}return document.documentElement.getAttribute(u$)};var uX=()=>{if(typeof window==="undefined"||!window.matchMedia){return false}return window.matchMedia("(prefers-reduced-motion: reduce)").matches};var uJ=()=>{var e=uZ();// Explicit override always wins.
if(e==="reduce")return true;// 'auto' (or unset) defers to the OS/browser setting.
return uX()};/**
 * Resolves whether motion should be reduced, honoring:
 * - data-tutor-motion="reduce" on <html>  -> always reduce
 * - data-tutor-motion="auto" (or absent)  -> defer to prefers-reduced-motion
 */var u0=()=>{var e=(0,_._)((0,h.useState)(uJ),2),t=e[0],r=e[1];(0,h.useEffect)(()=>{if(typeof window==="undefined"||!window.matchMedia){return}var e=window.matchMedia("(prefers-reduced-motion: reduce)");var t=()=>r(uJ());t();e.addEventListener("change",t);// In case data-tutor-motion is toggled at runtime (e.g. a settings panel)
var n=new MutationObserver(t);n.observe(document.documentElement,{attributes:true,attributeFilter:[u$]});return()=>{e.removeEventListener("change",t);n.disconnect()}},[]);return t};// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var u1=r(45703);var u2=/*#__PURE__*/r.n(u1);// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/styleDomAPI.js
var u6=r(15588);var u4=/*#__PURE__*/r.n(u6);// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/insertBySelector.js
var u5=r(56040);var u3=/*#__PURE__*/r.n(u5);// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var u8=r(14735);var u7=/*#__PURE__*/r.n(u8);// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/insertStyleElement.js
var u9=r(4003);var fe=/*#__PURE__*/r.n(u9);// EXTERNAL MODULE: ./node_modules/.pnpm/style-loader@4.0.0_webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/style-loader/dist/runtime/styleTagTransform.js
var ft=r(27888);var fr=/*#__PURE__*/r.n(ft);// EXTERNAL MODULE: ./node_modules/.pnpm/css-loader@7.1.5_@rspack+core@2.3.4_@swc+helpers@0.5.24__webpack@5.113.0_esbuild@0.28.2_postcss@8.5.33_svgo@4.1.0_/node_modules/css-loader/dist/cjs.js!./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/src/style.css
var fn=r(46975);// CONCATENATED MODULE: ./node_modules/.pnpm/react-day-picker@9.14.0_react@18.3.1/node_modules/react-day-picker/src/style.css
var fi={};fi.styleTagTransform=fr();fi.setAttributes=u7();fi.insert=u3().bind(null,"head");fi.domAPI=u4();fi.insertStyleElement=fe();var fo=u2()(fn/* ["default"] */.A,fi);/* export default */const fa=fn/* ["default"] */.A&&fn/* ["default"].locals */.A.locals?fn/* ["default"].locals */.A.locals:undefined;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormDateInput.tsx
// Create DayPicker formatters based on WordPress locale
var fs=()=>{if(typeof window==="undefined"||!window.wp||!window.wp.date){return}var e=wp.date.format;return{formatMonthDropdown:t=>e("F",t),formatMonthCaption:t=>e("F",t),formatCaption:t=>e("F",t),formatWeekdayName:t=>e("D",t)}};var fl=e=>{if(!e)return undefined;return(0,lb/* .isValid */.f)(new Date(e))?new Date(e.length===10?e+"T00:00:00":e):undefined};var fc=e=>{var t=e.label,r=e.field,n=e.fieldState,i=e.disabled,o=e.disabledBefore,s=e.disabledAfter,l=e.loading,c=e.placeholder,f=e.helpText,v=e.isClearable,m=v===void 0?true:v,g=e.onChange,b=e.dateFormat,w=b===void 0?nJ/* .DateFormats.monthDayYear */.UA.monthDayYear:b;var x=u0();var k=(0,h.useRef)(null);var A=(0,_._)((0,h.useState)(false),2),Y=A[0],I=A[1];var T=fl(r.value);var D=typeof window!=="undefined"&&window.wp&&window.wp.date;var M=T?D?window.wp.date.format("F j, Y",T):(0,aD/* .format */.GP)(T,w):"";var C=im({isOpen:Y,placement:ia.BOTTOM_LEFT}),O=C.triggerRef,E=C.position,H=C.popoverRef;var S=()=>{var e;I(false);(e=k.current)===null||e===void 0?void 0:e.focus()};var F=fl(o);var L=fl(s);return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:t,field:r,fieldState:n,disabled:i,loading:l,placeholder:c,helpText:f,children:e=>{var t=e.css,n=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fu.wrapper,ref:O,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},n),{css:[t,fu.input],title:M,ref:e=>{r.ref(e);// @ts-ignore
k.current=e},type:"text",value:M,onClick:e=>{e.stopPropagation();I(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();I(e=>!e)}},autoComplete:"off","data-input":true})),/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"calendarLine",width:30,height:32,style:fu.icon}),m&&r.value&&/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{isIconOnly:true,"aria-label":(0,p.__)("Clear","tutor"),size:"small",variant:"text",buttonCss:nh/* .styleUtils.inputClearButton */.x.inputClearButton,onClick:()=>{r.onChange("")},icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"times",width:12,height:12})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(ig,{isOpen:Y,onClickOutside:S,onEscape:S,children:/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:fu.pickerWrapper,style:{left:E.left,top:E.top},ref:H,children:/*#__PURE__*/(0,a/* .jsx */.Y)(uQ,{dir:nJ/* .isRTL */.V8?"rtl":"ltr",animate:!x,mode:"single",formatters:fs(),disabled:[!!F&&{before:F},!!L&&{after:L}],selected:T,onSelect:e=>{if(e){var t=(0,aD/* .format */.GP)(e,nJ/* .DateFormats.yearMonthDay */.UA.yearMonthDay);r.onChange(t);S();if(g){g(t)}}},showOutsideDays:true,captionLayout:"dropdown",autoFocus:true,defaultMonth:T||new Date,startMonth:F||new Date(new Date().getFullYear()-10,0),endMonth:L||new Date(new Date().getFullYear()+10,11),weekStartsOn:D?window.wp.date.getSettings().l10n.startOfWeek:0})})})]})}})};/* export default */const fd=fc;var fu={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;&:hover,&:focus-within{& > button{opacity:1;}}"),input:/*#__PURE__*/(0,s/* .css */.AH)("&[data-input]{padding-left:",c/* .spacing["40"] */.YK["40"],";}"),icon:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;top:50%;left:",c/* .spacing["8"] */.YK["8"],";transform:translateY(-50%);color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";"),pickerWrapper:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.body */.I.body("regular"),";position:absolute;background-color:",c/* .colorTokens.background.white */.I6.background.white,";box-shadow:",c/* .shadow.popover */.r7.popover,";border-radius:",c/* .borderRadius["6"] */.Vq["6"],";.rdp-root{--rdp-day-height:40px;--rdp-day-width:40px;--rdp-day_button-height:40px;--rdp-day_button-width:40px;--rdp-nav-height:40px;--rdp-today-color:",c/* .colorTokens.text.title */.I6.text.title,";--rdp-caption-font-size:",c/* .fontSize["18"] */.J["18"],";--rdp-accent-color:",c/* .colorTokens.action.primary["default"] */.I6.action.primary["default"],";--rdp-background-color:",c/* .colorTokens.background.hover */.I6.background.hover,";--rdp-accent-color-dark:",c/* .colorTokens.action.primary.active */.I6.action.primary.active,";--rdp-background-color-dark:",c/* .colorTokens.action.primary.hover */.I6.action.primary.hover,";--rdp-selected-color:",c/* .colorTokens.text.white */.I6.text.white,";--rdp-day_button-border-radius:",c/* .borderRadius.circle */.Vq.circle,";--rdp-outside-opacity:0.5;--rdp-disabled-opacity:0.25;}.rdp-months{margin:",c/* .spacing["16"] */.YK["16"],";}.rdp-month_grid{margin:0px;}.rdp-day{padding:0px;}.rdp-nav{--rdp-accent-color:",c/* .colorTokens.text.primary */.I6.text.primary,";button{border-radius:",c/* .borderRadius.circle */.Vq.circle,";&:hover,&:focus,&:active{background-color:",c/* .colorTokens.background.hover */.I6.background.hover,";color:",c/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible:not(:disabled){--rdp-accent-color:",c/* .colorTokens.text.white */.I6.text.white,";background-color:",c/* .colorTokens.background.brand */.I6.background.brand,";}}}.rdp-dropdown_root{.rdp-caption_label{padding:",c/* .spacing["8"] */.YK["8"],";}}.rdp-today{.rdp-day_button{font-weight:",c/* .fontWeight.bold */.Wy.bold,";}}.rdp-selected{color:var(--rdp-selected-color);background-color:var(--rdp-accent-color);border-radius:",c/* .borderRadius.circle */.Vq.circle,";font-weight:",c/* .fontWeight.regular */.Wy.regular,";.rdp-day_button{&:hover,&:focus,&:active{background-color:var(--rdp-accent-color);color:",c/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible{outline:2px solid var(--rdp-accent-color);outline-offset:2px;}&:not(.rdp-outside){color:var(--rdp-selected-color);}}}.rdp-day_button{&:hover,&:focus,&:active{background-color:var(--rdp-background-color);color:",c/* .colorTokens.text.primary */.I6.text.primary,";}&:focus-visible:not([disabled]){color:var(--rdp-selected-color);opacity:1;background-color:var(--rdp-accent-color);}}")};// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setMinutes.js
/**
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
 */function ff(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);n.setMinutes(t);return n}// Fallback for modularized imports:
/* export default */const fp=/* unused pure expression or super */null&&ff;// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setHours.js
/**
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
 */function fv(e,t,r){const n=(0,lD/* .toDate */.a)(e,r?.in);n.setHours(t);return n}// Fallback for modularized imports:
/* export default */const fh=/* unused pure expression or super */null&&fv;// EXTERNAL MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMinutes.js
var fm=r(44818);// CONCATENATED MODULE: ./node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/eachMinuteOfInterval.js
/**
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
 */function fg(e,t){const{start:r,end:n}=ca(t?.in,e);// Set to the start of the minute
r.setSeconds(0,0);let i=+r>+n;const o=i?+r:+n;let a=i?n:r;let s=t?.step??1;if(!s)return[];if(s<0){s=-s;i=!i}const l=[];while(+a<=o){l.push((0,ly/* .constructFrom */.w)(r,a));a=(0,fm/* .addMinutes */.z)(a,s)}return i?l.reverse():l}// Fallback for modularized imports:
/* export default */const fb=/* unused pure expression or super */null&&fg;// CONCATENATED MODULE: ./assets/src/js/v3/shared/components/fields/FormTimeInput.tsx
var fy=e=>{var t=e.label,r=e.field,n=e.fieldState,i=e.interval,o=i===void 0?30:i,s=e.disabled,l=e.loading,c=e.placeholder,f=e.helpText,v=e.isClearable,m=v===void 0?true:v;var g=(0,_._)((0,h.useState)(false),2),b=g[0],w=g[1];var x=(0,h.useRef)(null);var k=(0,h.useRef)(null);var A=(0,h.useMemo)(()=>{var e=ff(fv(new Date,0),0);var t=ff(fv(new Date,23),59);var r=fg({start:e,end:t},{step:o});return r.map(e=>(0,aD/* .format */.GP)(e,nJ/* .DateFormats.hoursMinutes */.UA.hoursMinutes))},[o]);var Y=nX({options:A.map(e=>({label:e,value:e})),isOpen:b,selectedValue:r.value,onSelect:e=>{r.onChange(e.value);w(false)},onClose:()=>w(false)}),I=Y.activeIndex,T=Y.setActiveIndex;(0,h.useEffect)(()=>{if(b&&I>=0&&k.current){k.current.scrollIntoView({block:"nearest",behavior:"smooth"})}},[b,I]);return/*#__PURE__*/(0,a/* .jsx */.Y)(nH,{label:t,field:r,fieldState:n,disabled:s,loading:l,placeholder:c,helpText:f,children:e=>{var t;var n=e.css,i=(0,nc._)(e,["css"]);return/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fw.wrapper,ref:x,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("input",(0,u._)((0,d._)({},i),{ref:r.ref,css:[n,fw.input],type:"text",onClick:e=>{e.stopPropagation();w(e=>!e)},onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();w(e=>!e)}if(e.key==="Tab"){w(false)}},value:(t=r.value)!==null&&t!==void 0?t:"",onChange:e=>{var t=e.target.value;r.onChange(t)},autoComplete:"off","data-input":true})),/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"clock",width:32,height:32,style:fw.icon}),m&&r.value&&/*#__PURE__*/(0,a/* .jsx */.Y)(nl/* ["default"] */.A,{isIconOnly:true,"aria-label":(0,p.__)("Clear","tutor"),size:"small",variant:"text",buttonCss:nh/* .styleUtils.inputClearButton */.x.inputClearButton,onClick:()=>r.onChange(""),icon:/*#__PURE__*/(0,a/* .jsx */.Y)(y/* ["default"] */.A,{name:"times",width:12,height:12})})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(iI,{triggerRef:x,isOpen:b,closePopover:()=>w(false),animationType:r6/* .AnimationType.slideDown */.J6.slideDown,children:/*#__PURE__*/(0,a/* .jsx */.Y)("ul",{css:fw.list,children:A.map((e,t)=>{return/*#__PURE__*/(0,a/* .jsx */.Y)("li",{css:fw.listItem,ref:I===t?k:null,"data-active":I===t,children:/*#__PURE__*/(0,a/* .jsx */.Y)("button",{type:"button",css:fw.itemButton,onClick:()=>{r.onChange(e);w(false)},onMouseOver:()=>T(t),onMouseLeave:()=>t!==I&&T(-1),onFocus:()=>T(t),children:e})},t)})})})]})}})};/* export default */const f_=fy;var fw={wrapper:/*#__PURE__*/(0,s/* .css */.AH)("position:relative;&:hover,&:focus-within{& > button{opacity:1;}}"),input:/*#__PURE__*/(0,s/* .css */.AH)("&[data-input]{padding-left:",c/* .spacing["40"] */.YK["40"],";}"),icon:/*#__PURE__*/(0,s/* .css */.AH)("position:absolute;top:50%;left:",c/* .spacing["8"] */.YK["8"],";transform:translateY(-50%);color:",c/* .colorTokens.icon["default"] */.I6.icon["default"],";"),list:/*#__PURE__*/(0,s/* .css */.AH)("height:380px;list-style:none;padding:0;margin:0;",nh/* .styleUtils.overflowYAuto */.x.overflowYAuto,";"),listItem:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;height:40px;cursor:pointer;display:flex;align-items:center;transition:background-color 0.3s ease-in-out;&[data-active='true']{background-color:",c/* .colorTokens.background.hover */.I6.background.hover,";}:hover{background-color:",c/* .colorTokens.background.hover */.I6.background.hover,";}"),itemButton:/*#__PURE__*/(0,s/* .css */.AH)(nh/* .styleUtils.resetButton */.x.resetButton,";",g/* .typography.body */.I.body(),";margin:",c/* .spacing["4"] */.YK["4"]," ",c/* .spacing["12"] */.YK["12"],";width:100%;height:100%;&:focus,&:active,&:hover{background:none;color:",c/* .colorTokens.text.primary */.I6.text.primary,";}")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/CouponValidity.tsx
function fx(){var e=(0,f/* .useFormContext */.xW)();var t=e.watch("is_end_enabled");var r=e.watch("start_date");var n=e.watch("start_time");var i=!!r&&!!n;return/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{bordered:true,css:fA.discountWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:fA.couponWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(no,{children:(0,p.__)("Validity","tutor")})}),/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{css:[nh/* .styleUtils.boxReset */.x.boxReset,fA.validityWrapper],children:[/*#__PURE__*/(0,a/* .jsx */.Y)(na,{css:fA.dateTimeTitle,children:(0,p.__)("Starts from","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fA.dateTimeWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"start_date",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(fd,(0,u._)((0,d._)({},e),{placeholder:"2030-10-24"}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"start_time",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(f_,(0,u._)((0,d._)({},e),{placeholder:"12:30 PM"}))})]}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{control:e.control,name:"is_end_enabled",render:t=>/*#__PURE__*/(0,a/* .jsx */.Y)(lp,(0,u._)((0,d._)({},t),{label:(0,p.__)("Set end date","tutor"),description:(0,p.__)("Leaving the end date blank will make the coupon valid indefinitely.","tutor"),onChange:t=>{if(!t){e.setValue("end_date","");e.setValue("end_time","")}},disabled:!i,labelCss:fA.setEndDateLabel}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:i&&t,children:/*#__PURE__*/(0,a/* .jsxs */.FD)(a/* .Fragment */.FK,{children:[/*#__PURE__*/(0,a/* .jsx */.Y)(na,{css:fA.dateTimeTitle,children:(0,p.__)("Ends in","tutor")}),/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fA.dateTimeWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"end_date",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(fd,(0,u._)((0,d._)({},e),{placeholder:"2030-10-24",disabledBefore:r}))}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"end_time",control:e.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(f_,(0,u._)((0,d._)({},e),{placeholder:"12:30 PM"}))})]})]})})]})]})}/* export default */const fk=fx;var fA={discountWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),couponWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";"),validityWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),dateTimeWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;gap:",c/* .spacing["12"] */.YK["12"],";width:fit-content;"),dateTimeTitle:/*#__PURE__*/(0,s/* .css */.AH)("color:",c/* .colorTokens.text.title */.I6.text.title,";"),setEndDateLabel:/*#__PURE__*/(0,s/* .css */.AH)(g/* .typography.caption */.I.caption(),";color:",c/* .colorTokens.text.title */.I6.text.title,";")};// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/coupon/PurchaseRequirements.tsx
function fY(){var e;var t=(0,f/* .useFormContext */.xW)();var r=nd/* .tutorConfig.tutor_currency */.P.tutor_currency;// translators: %s is the currency symbol, e.g. $, €, ¥
var n=(0,p.sprintf)((0,p.__)("Minimum purchase amount (%s)","tutor"),(e=r===null||r===void 0?void 0:r.symbol)!==null&&e!==void 0?e:"$");var i=[{label:(0,p.__)("No minimum requirements","tutor"),value:"no_minimum"},{label:n,value:"minimum_purchase"},{label:(0,p.__)("Minimum quantity of courses","tutor"),value:"minimum_quantity"}];return/*#__PURE__*/(0,a/* .jsxs */.FD)(ni,{bordered:true,css:fT.discountWrapper,children:[/*#__PURE__*/(0,a/* .jsx */.Y)("div",{css:fT.couponWrapper,children:/*#__PURE__*/(0,a/* .jsx */.Y)(no,{children:(0,p.__)("Minimum Purchase Requirements","tutor")})}),/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"purchase_requirement",control:t.control,render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(la,(0,u._)((0,d._)({},e),{options:i,wrapperCss:fT.radioGroupWrapper,onSelectRender:e=>{return/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:e.value==="minimum_purchase"||e.value==="minimum_quantity",children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fT.requirementInput,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:e.value==="minimum_purchase",children:/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"purchase_requirement_value",control:t.control,rules:i8(),render:e=>{var t;return/*#__PURE__*/(0,a/* .jsx */.Y)(n$,(0,u._)((0,d._)({},e),{type:"number",placeholder:(0,p.__)("0.00","tutor"),content:(t=r===null||r===void 0?void 0:r.symbol)!==null&&t!==void 0?t:"$",contentCss:nh/* .styleUtils.inputCurrencyStyle */.x.inputCurrencyStyle}))}})}),/*#__PURE__*/(0,a/* .jsx */.Y)(b/* ["default"] */.A,{when:e.value==="minimum_quantity",children:/*#__PURE__*/(0,a/* .jsx */.Y)(f/* .Controller */.xI,{name:"purchase_requirement_value",control:t.control,rules:i8(),render:e=>/*#__PURE__*/(0,a/* .jsx */.Y)(s7,(0,u._)((0,d._)({},e),{type:"number",placeholder:(0,p.__)("0","tutor")}))})})]})})}}))})]})}/* export default */const fI=fY;var fT={discountWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["12"] */.YK["12"],";"),couponWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["4"] */.YK["4"],";"),requirementInput:/*#__PURE__*/(0,s/* .css */.AH)("width:30%;margin-left:",c/* .spacing["28"] */.YK["28"],";margin-top:",c/* .spacing["8"] */.YK["8"],";"),radioGroupWrapper:/*#__PURE__*/(0,s/* .css */.AH)("display:flex;flex-direction:column;gap:",c/* .spacing["8"] */.YK["8"],";")};// EXTERNAL MODULE: ./assets/src/js/v3/entries/coupon-details/components/layout/Topbar.tsx + 1 modules
var fD=r(36715);// CONCATENATED MODULE: ./assets/src/js/v3/entries/coupon-details/components/layout/MainContent.tsx
function fM(){return/*#__PURE__*/(0,a/* .jsx */.Y)(l/* ["default"] */.A,{children:/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fC.content,children:[/*#__PURE__*/(0,a/* .jsxs */.FD)("div",{css:fC.left,children:[/*#__PURE__*/(0,a/* .jsx */.Y)(ld,{}),/*#__PURE__*/(0,a/* .jsx */.Y)(aY,{}),/*#__PURE__*/(0,a/* .jsx */.Y)(lm,{}),/*#__PURE__*/(0,a/* .jsx */.Y)(fI,{}),/*#__PURE__*/(0,a/* .jsx */.Y)(fk,{})]}),/*#__PURE__*/(0,a/* .jsx */.Y)("div",{children:/*#__PURE__*/(0,a/* .jsx */.Y)(lK,{})})]})})}var fC={content:/*#__PURE__*/(0,s/* .css */.AH)("min-height:calc(100vh - ",fD/* .TOPBAR_HEIGHT */.H,"px);width:100%;display:grid;grid-template-columns:1fr 342px;gap:",c/* .spacing["36"] */.YK["36"],";margin-top:",c/* .spacing["32"] */.YK["32"],";padding-inline:",c/* .spacing["8"] */.YK["8"],";",c/* .Breakpoint.smallTablet */.EA.smallTablet,"{grid-template-columns:1fr 280px;}",c/* .Breakpoint.mobile */.EA.mobile,"{grid-template-columns:1fr;}"),left:/*#__PURE__*/(0,s/* .css */.AH)("width:100%;display:flex;flex-direction:column;gap:",c/* .spacing["16"] */.YK["16"],";")}}}]);