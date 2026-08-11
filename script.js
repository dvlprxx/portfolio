// Contact START
const phoneInput = document.getElementById("phoneInput");

const customSelect = document.getElementById("courseSelect");
const selectedOption = customSelect.querySelector(".selected-option");
const hiddenInput = document.getElementById("selectedCourse");

customSelect.querySelector(".select-trigger").addEventListener("click", () => {
    customSelect.classList.toggle("active");
});

customSelect.querySelectorAll(".select-option").forEach(option => {
    option.addEventListener("click", () => {
        selectedOption.textContent = option.textContent;
        hiddenInput.value = option.textContent;
        customSelect.classList.remove("active");
    });
});

document.addEventListener("click", (e) => {
    if (!customSelect.contains(e.target)) {
        customSelect.classList.remove("active");
    }
});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("fullName");
    const phone = document.getElementById("phoneInput");
    const course = document.getElementById("selectedCourse");

    let valid = true;

    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });

    if (name.value.trim() === "") {
        name.parentElement.querySelector(".error-message").textContent = "Enter the full name";
        valid = false;
    }

    if (phone.value.length < 14) {
        phone.closest(".form-group").querySelector(".error-message").textContent = "Enter the full nickname.";
        valid = false;
    }

    if (course.value.trim() === "") {
        course.parentElement.querySelector(".error-message").textContent = "Select a service";
        valid = false;
    }

    if (valid) {
        alert("Ma'lumot yuborildi!");
        form.reset();
        selectedOption.textContent = "Select a service";
    }
});


// Slider START
const workGrid = document.querySelector(".work-grid");
const workCards = document.querySelectorAll(".work-card");

const prevButton = document.querySelector(".work-prev");
const nextButton = document.querySelector(".work-next");

let currentSlide = 0;

function updateSlider() {
  if (window.innerWidth > 768) return;

  workCards[currentSlide].scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center"
  });
}

nextButton.addEventListener("click", function () {
  if (currentSlide < workCards.length - 1) {
    currentSlide++;
    updateSlider();
  }
});

prevButton.addEventListener("click", function () {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlider();
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 768) {
    currentSlide = 0;
    workGrid.scrollTo({
      left: 0,
      behavior: "instant"
    });
  }
});
