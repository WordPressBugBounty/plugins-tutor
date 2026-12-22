(()=>{"use strict";// CONCATENATED MODULE: external "wp.i18n"
const t=wp.i18n;// CONCATENATED MODULE: ./assets/src/js/gutenberg/custom-button.js
/**
 * Add custom button on Gutenberg header to open Tutor frontend
 * builder
 *
 * @since v2.0.5
 */(function(n,e){var r="tutor-frontend-builder-trigger";// prepare our custom link's html.
var o='\n        <a id="'.concat(r,'" class="tutor-btn tutor-btn-primary tutor-btn-sm tutor-text-nowrap" href="').concat(tutorInlineData.frontend_dashboard_url,'" target="_blank">\n        ').concat((0,t.__)("Edit with Frontend Course Builder","tutor"),"\n        </a>\n    ");// check if gutenberg's editor root element is present.
var a=document.getElementById("editor");if(!a){return}var i=e.data.subscribe(function(){setTimeout(function(){if(!document.getElementById(r)){var t=a.querySelector(".edit-post-header-toolbar");if(t instanceof HTMLElement){t.insertAdjacentHTML("beforeend",o)}}},100)});// unsubscribe is a function - it's not used right now 
// but in case you'll need to stop this link from being reappeared at any point you can just call unsubscribe();
})(window,wp);// CONCATENATED MODULE: ./assets/src/js/gutenberg/index.js
})();