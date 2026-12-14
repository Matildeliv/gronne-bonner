// Find elementerne
const submitBtn = document.querySelector(".donation-form button[type='submit']");
const amountInputs = document.querySelectorAll("input[name='amount']");

// Opdater knappens tekst, når et beløb vælges
amountInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (input.value === "other") {
      submitBtn.textContent = "Støt nu";
    } else {
      submitBtn.textContent = `Støt med ${input.value} kr.`;
    }
  });
});

/*andet beløb*/
const otherWrapper = document.getElementById("other-amount");
const amountInputs = document.querySelectorAll("input[name='amount']");

amountInputs.forEach((input) => {
  input.addEventListener("change", () => {
    otherWrapper.hidden = input.value !== "other";
  });
});

console.log("Valgt beløb:", input.value);
