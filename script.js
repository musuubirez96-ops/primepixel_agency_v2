document.addEventListener("DOMContentLoaded", function() {

  // Scroll Reveal
  const sections = document.querySelectorAll('.section');
  const revealOnScroll = () => {
    const triggerPoint = window.innerHeight * 0.85;
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if(top < triggerPoint){
        section.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Contact Form
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", function(e){
      document.getElementById("formMessage").innerText = "Sending your message...";
    });
  }

});