// Find elementerne
const submitBtn = document.querySelector(".donation-form button[type='submit']");
const amountInputs = document.querySelectorAll("input[name='amount']");
const otherWrapper = document.getElementById("other-amount");
const customInput = document.getElementById("amount-custom");

// Opdater knappens tekst ud fra det valgte beløb
function updateButton() {
  const selected = document.querySelector("input[name='amount']:checked");
  if (!selected) return;

  if (selected.value === "other") {
    const amount = Number(customInput.value);
    submitBtn.textContent = amount > 0 ? `Støt med ${amount} kr.` : "Støt nu";
  } else {
    submitBtn.textContent = `Støt med ${selected.value} kr.`;
  }
}

// Når et beløb vælges
amountInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const isOther = input.value === "other";

    // Vis eller skjul feltet til andet beløb
    otherWrapper.hidden = !isOther;
    customInput.required = isOther;

    if (isOther) {
      customInput.focus();
    } else {
      customInput.value = "";
    }

    updateButton();
  });
});

// Mens man skriver i feltet, opdateres knappen live
customInput.addEventListener("input", updateButton);
