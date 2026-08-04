/* Brosnan Refrigeration Ltd — site interactions */
(function(){
  'use strict';

  // ---- intro overlay ----
  var intro = document.getElementById('intro');
  if(intro){
    window.addEventListener('load', function(){
      setTimeout(function(){ intro.classList.add('gone'); }, 650);
    });
    // safety: never trap the page
    setTimeout(function(){ intro.classList.add('gone'); }, 2600);
  }

  // ---- nav solid on scroll ----
  var nav = document.getElementById('nav');
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 40) nav.classList.add('solid'); else nav.classList.remove('solid');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // ---- mobile menu ----
  var burger = document.getElementById('burger');
  if(burger && nav){
    burger.addEventListener('click', function(){
      nav.classList.toggle('open');
      nav.classList.add('solid');
    });
    nav.querySelectorAll('.nav-links a').forEach(function(a){
      a.addEventListener('click', function(){ nav.classList.remove('open'); });
    });
  }

  // ---- hero rotating slides ----
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  if(slides.length > 1){
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(!reduce){
      var i = 0;
      setInterval(function(){
        slides[i].classList.remove('on');
        i = (i + 1) % slides.length;
        slides[i].classList.add('on');
      }, 5200);
    }
  }

  // ---- scroll reveal ----
  var revs = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    revs.forEach(function(el){ io.observe(el); });
  } else {
    revs.forEach(function(el){ el.classList.add('in'); });
  }

  // ---- build Gmail compose links (Cloudflare-safe, no raw email in HTML) ----
  document.querySelectorAll('a[data-gmail]').forEach(function(a){
    var to = a.getAttribute('data-user') + '@' + a.getAttribute('data-domain');
    a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) +
             '&su=' + (a.getAttribute('data-su') || '') +
             '&body=' + (a.getAttribute('data-body') || '');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // ---- footer year ----
  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
})();
