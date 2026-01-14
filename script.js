
(function(){
  const btn = document.getElementById("menuBtn");
  const links = document.getElementById("navlinks");
  if(btn && links){
    btn.addEventListener("click", ()=>{
      const isOpen = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Contact "finalisé" en statique : mailto fiable
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name")||"").toString().trim();
      const email = (data.get("email")||"").toString().trim();
      const msg = (data.get("message")||"").toString().trim();

      const to = form.getAttribute("data-to") || "";
      if(!to){
        alert("Email de réception manquant.");
        return;
      }
      const subject = encodeURIComponent("Contact via le site");
      const body = encodeURIComponent(
        "Nom: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + msg + "\n"
      );
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }
})();