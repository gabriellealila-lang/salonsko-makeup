// CONFIRMATION AUTOMATIQUE RESERVATION
const form = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", function(e){
  e.preventDefault();
  confirmation.innerHTML = `
    <h3 style="color:#b266ff; margin-top:20px;">
      ✨ Votre réservation a été enregistrée avec succès !
    </h3>
  `;
  form.reset();
});

// NAVBAR SCROLL
window.addEventListener("scroll",()=>{
  document.querySelector("nav").style.background =
  window.scrollY > 50 ? "black" : "rgba(0,0,0,0.6)";
});
