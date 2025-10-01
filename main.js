// Smooth scroll to next section when dot clicked
  document.getElementById('scrollDot').addEventListener('click', function(){
    
    window.scrollBy({ top: 600, left: 0, behavior: 'smooth' });
  });

  //scroll width large enough
  function ensureScrollLoop() {
    const wrap = document.getElementById('scroll');
    // Duplicate animation
    const viewport = window.innerWidth;
    while (wrap.scrollWidth < viewport * 2) {
      wrap.innerHTML += wrap.innerHTML; // duplicate
    }
  }
  ensureScrollLoop();
  window.addEventListener('resize', ensureScrollLoop);
