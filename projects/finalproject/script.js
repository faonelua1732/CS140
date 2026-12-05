const form = document.querySelector("#interest-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#visitor-name").value;
    const experience = document.querySelector("#experience").value;
    const result = document.querySelector("#form-result");

    result.textContent =
      "Thank you, " + name + "! You selected: " + experience + ".";

    form.reset();
  });
}