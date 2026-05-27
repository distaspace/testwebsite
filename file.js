// Smooth scrolling (Lenis)
const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 1.0 });
function raf(time){ lenis.raf(time); requestAnimationFrame(raf) }
requestAnimationFrame(raf);

// GSAP + ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Hero intro
gsap.timeline({ defaults:{ ease:"power2.out" }})
  .to(".hero-title .line", { y:0, opacity:1, duration:.6, stagger:.12 }, 0)
  .to(".hero-sub", { opacity:1, y:0, duration:.5 }, .3)
  .to(".hero-ctas", { opacity:1, y:0, duration:.5 }, .45);

// Parallax leggero su hero marker/noise
gsap.to(".hero-bg .marker", {
  xPercent: 3, yPercent: -4, rotate: -1,
  scrollTrigger: { trigger: ".hero", start:"top top", end:"bottom top", scrub: true }
});

// Marquee pause handled via CSS :hover (già fatto)

// Tilt 3D cards (servizi) — JavaScript-light tilt
document.querySelectorAll(".card.tilt").forEach(card=>{
  const r = 10; // max tilt
  let hover = false;
  card.addEventListener("mouseenter", ()=> hover = true);
  card.addEventListener("mouseleave", ()=>{
    hover = false;
    card.style.transform = `perspective(700px) rotateX(0deg) rotateY(0deg)`;
    card.style.boxShadow = "";
  });
  card.addEventListener("mousemove", (e)=>{
    if(!hover) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const rx = ((y/rect.height)-0.5) * -2 * r;
    const ry = ((x/rect.width)-0.5) * 2 * r;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    card.style.boxShadow = `0 20px 60px rgba(0,0,0,.35), 0 0 0 1px rgba(255,106,0,.35)`;
  });
});

// Reveal on scroll (works)
gsap.utils.toArray(".work").forEach((el, i)=>{
  gsap.to(el, {
    y:0, opacity:1, duration:.7, ease:"power2.out",
    scrollTrigger:{ trigger: el, start:"top 85%", toggleActions:"play none none reverse" }
  });
  // micro-parallax on image
  const img = el.querySelector(".work-img");
  gsap.to(img, {
    yPercent: -10,
    scrollTrigger: { trigger: el, start:"top bottom", end:"bottom top", scrub:true }
  });
});

// Transizione verso case study (placeholder)
document.querySelectorAll(".work").forEach(link=>{
  link.addEventListener("click", (e)=>{
    e.preventDefault();
    const name = link.dataset.work || "Case Study";
    // mini overlay transition
    const overlay = document.createElement("div");
    overlay.style.position="fixed"; overlay.style.inset="0";
    overlay.style.background="rgba(14,14,14,0)";
    overlay.style.pointerEvents="none"; overlay.style.zIndex="1000";
    document.body.appendChild(overlay);
    gsap.to(overlay,{ background:"rgba(14,14,14,1)", duration:.35, ease:"power2.inOut",
      onComplete(){
        alert(`Preview: aprirei la pagina “${name}”. (Placeholder)`);
        gsap.to(overlay,{ background:"rgba(14,14,14,0)", duration:.35, ease:"power2.inOut",
          onComplete(){ overlay.remove(); }
        });
      }
    });
  });
});

// Bottone magnetico (CTA)
const magnet = document.querySelector(".btn.magnet");
if(magnet){
  let rAF=null;
  magnet.addEventListener("mousemove", (e)=>{
    const rect = magnet.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width/2);
    const y = e.clientY - (rect.top + rect.height/2);
    if(rAF) cancelAnimationFrame(rAF);
    rAF = requestAnimationFrame(()=>{
      magnet.style.transform = `translate(${x*0.15}px, ${y*0.15}px)`;
      magnet.style.boxShadow = `0 10px 30px rgba(255,106,0,.35)`;
    });
  });
  magnet.addEventListener("mouseleave", ()=>{
    magnet.style.transform = `translate(0,0)`;
    magnet.style.boxShadow = `none`;
  });
}

// Respect reduced motion
const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (mediaQuery.matches) {
  lenis.stop();
  document.documentElement.classList.add("reduced-motion");
}
