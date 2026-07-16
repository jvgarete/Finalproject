const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const year = document.getElementById("year");
const greetingText = document.getElementById("greetingText");
const currentDate = document.getElementById("currentDate");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

if (greetingText) {
  const hour = new Date().getHours();

  if (hour < 12) {
    greetingText.textContent = "Good Morning from Ayasib Coffee";
  } else if (hour < 18) {
    greetingText.textContent = "Good Afternoon from Ayasib Coffee";
  } else {
    greetingText.textContent = "Good Evening from Ayasib Coffee";
  }
}

if (currentDate) {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  currentDate.textContent = `Today is ${new Date().toLocaleDateString("en-US", options)}`;
}

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      formMessage.style.color = "red";
      formMessage.textContent = "Please fill out all fields.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formMessage.style.color = "red";
      formMessage.textContent = "Please enter a valid email address.";
      return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
      "Thank you! Your message has been sent successfully.";
    contactForm.reset();
  });
}
