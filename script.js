document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => nav.classList.toggle("open"));

  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    document.querySelector("#status").textContent =
      `Thanks, ${name}! Your demo message has been validated. This static website does not send emails.`;
    form.reset();
  });
});