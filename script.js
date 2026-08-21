(function(){
  "use strict";

  var stages = Array.prototype.slice.call(document.querySelectorAll(".stage"));
  var navItems = Array.prototype.slice.call(document.querySelectorAll(".stage-nav__item"));
  var rollFill = document.getElementById("rollFill");
  var rollTear = document.getElementById("rollTear");

  // --- Nav click -> smooth scroll ---
  navItems.forEach(function(btn){
    btn.addEventListener("click", function(){
      var target = document.getElementById(btn.getAttribute("data-target"));
      if(target){
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // --- Scroll progress: paper unrolling ---
  function updateProgress(){
    var doc = document.documentElement;
    var scrollTop = doc.scrollTop || document.body.scrollTop;
    var scrollHeight = doc.scrollHeight - doc.clientHeight;
    var pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    rollFill.style.width = pct + "%";
    rollTear.style.left = pct + "%";
  }
  document.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // --- Active nav highlight + stage reveal via IntersectionObserver ---
  if("IntersectionObserver" in window){
    var revealObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
        }
      });
    }, { threshold: 0.15 });
    stages.forEach(function(s){ revealObserver.observe(s); });

    var navObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var id = entry.target.id;
        var navBtn = navItems.filter(function(b){ return b.getAttribute("data-target") === id; })[0];
        if(!navBtn) return;
        if(entry.isIntersecting){
          navItems.forEach(function(b){ b.classList.remove("is-active"); });
          navBtn.classList.add("is-active");
        }
      });
    }, { threshold: 0.5 });
    stages.forEach(function(s){ navObserver.observe(s); });
  } else {
    stages.forEach(function(s){ s.classList.add("is-visible"); });
  }
})();
