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

// Når formularen indsendes, vises modal vinduet //
// --- Tak-modal ---
const form = document.querySelector(".donation-form");
const modal = document.getElementById("thanks-modal");
const thanksName = document.getElementById("thanks-name");
const thanksAmount = document.getElementById("thanks-amount");
const thanksClose = document.getElementById("thanks-close");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stopper siden i at genindlæse

  // Hent navn
  const name = document.getElementById("navn").value.trim();

  // Hent beløb (fast beløb eller valgfrit)
  const selected = document.querySelector("input[name='amount']:checked");
  let amount = selected ? selected.value : "";
  if (amount === "other") {
    amount = customInput.value;
  }

  // Indsæt i modalen
  thanksName.textContent = name;
  thanksAmount.textContent = `${amount} kr.`;

  modal.showModal();
});

// Luk modalen og nulstil formularen
thanksClose.addEventListener("click", () => {
  modal.close();
  form.reset();
  otherWrapper.hidden = true;
  submitBtn.textContent = "Støt nu";
});

