
// Header Scroll
let  nav = document.querySelector(".navbar");
window.onscroll = function (){
    if (document.documentElement.scrollTop > 50) {
        nav.classList.add("header-scrolled")
    }else{
        nav.classList.remove("header-scrolled")
    }
}


// nav hide
let navBar = document.querySelectorAll(".nav-link")
let navCollapse = document.querySelector(".navbar-collapse.collapse")
navBar.forEach(function(a){
    a.addEventListener("click", function(){
        navCollapse.classList.remove("show");
    })
});



// Swiper Slider
var swiper = new Swiper('.mySwiper', {
  direction: 'vertical',
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
  },
  autoplay: {
    delay: 3500,
  },
});


// Counter Design

     document.addEventListener("DOMContentLoaded", () => {
    function counter(id, end, duration) {
      const obj = document.getElementById(id);
      if (!obj) return;

      let start = 0;
      let current = start;
      let range = 50;
      let increment = Math.ceil(end / (duration / range));

      let timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          current = end;
          clearInterval(timer);
        }
        obj.textContent = current;
      }, range);
    }

    counter("count-1", 1432, 3000);
    counter("count-2", 2354, 2500);
    counter("count-3", 1950, 2000);
    counter("count-4", 1120, 3000);
  });


// Our Partner
 var swiper = new Swiper(".our-partner", {
  slidesPerView: 5,
  spaceBetween: 30,
  loop:true,
  autoplay:{
    delay: 2000,
  },
  breakpoints: {
    '991': {
      slidesPerView: 5,
      spaceBetween: 10,
    },
    '767': {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    '320': {
      slidesPerView: 2,
      spaceBetween: 8,
    },

  },

});


document.addEventListener("DOMContentLoaded", () => {
  const signUpButtons = document.querySelectorAll(".sign-up-btn");
  const planInput = document.getElementById("selectedPlanInput");
  const signupModal = document.getElementById("signupModal");
  const signupForm = document.getElementById("signupForm");

  signUpButtons.forEach(button => {
    button.addEventListener("click", () => {
      const planName = button.getAttribute("data-plan");
      if (planInput) planInput.value = planName;

      const modal = new bootstrap.Modal(signupModal);
      modal.show();
    });
  });

  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const modalInstance = bootstrap.Modal.getInstance(signupModal);
    modalInstance.hide();

    signupForm.reset();

    const toastElement = document.getElementById("signupToast");
    const toast = new bootstrap.Toast(toastElement, {
      delay: 2000, // auto hide after 2s
      autoHide: true
    });
    toast.show();
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const bookNowButtons = document.querySelectorAll(".book-now-btn");
  const roomInput = document.getElementById("selectedRoomInput");
  const bookingForm = document.getElementById("bookingForm");
  const bookingModal = document.getElementById("bookingModal");

  bookNowButtons.forEach(button => {
    button.addEventListener("click", () => {
      const roomName = button.getAttribute("data-room");
      if (roomInput) {
        roomInput.value = roomName;
      }
    });
  });

   bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Close the modal
    const modalInstance = bootstrap.Modal.getInstance(bookingModal);
    modalInstance.hide();

    // Reset the form
    bookingForm.reset();

    // Show toast
    const toastElement = document.getElementById("bookingToast");
    const toast = new bootstrap.Toast(toastElement, {
      delay: 3000,
      autoHide: true
    });
    toast.show();
  });
});


