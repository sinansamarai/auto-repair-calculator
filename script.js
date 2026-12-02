const form = document.getElementById('calculator');
const total = document.getElementById('total');

// Calculate the estimate when the form is submitted.
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const hours = Number(document.getElementById('hours').value);
  const rate = Number(document.getElementById('rate').value);
  const parts = Number(document.getElementById('parts').value);
  const estimate = hours * rate + parts;
  total.textContent = Number.isFinite(estimate)
    ? estimate.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
    : 'Amount too large';
});

// Clear the displayed estimate when the form is reset.
form.addEventListener('reset', function () {
  total.textContent = '$0.00';
});
