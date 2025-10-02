WebFont.load({  google: {    families: ["IBM Plex Mono:200,300,regular"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);

gsap.registerPlugin(ScrollTrigger,SplitText,CustomEase,ScrambleTextPlugin);

document.addEventListener("DOMContentLoaded", function() {function load2k(e){let t=document.createElement("script");t.setAttribute("src",e),t.setAttribute("type","module"),document.body.appendChild(t),t.addEventListener("load",()=>{console.log("Slater loaded 2k.js: https://slater.app/16118.js 🤙")}),t.addEventListener("error",e=>{console.log("Error loading file",e)})}let src=window.location.host.includes("webflow.io")?"https://slater.app/16118.js":"https://assets.slater.app/slater/16118.js?v=1.0";load2k(src);})


var options = {
    animate: true,
    patternWidth: 200,
    patternHeight: 200,
    grainOpacity: .28,
    grainDensity: 1.4,
    grainWidth: .5,
    grainHeight: .5
};
grained("#grain", options);







  gsap.to(".loader-gauge", {
      opacity: 1,
      ease: "power3.inOut",
      duration: .5,
    delay: .2,
    })



gsap.set("[load-overlay]", {
      opacity: .5
    })
