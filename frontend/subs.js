const buttons = document.querySelectorAll('button[data-plan]');
const result = document.getElementById('result');

function selectPlan(button) {
  buttons.forEach((b) => {
    const chosen = b === button;
    b.setAttribute('aria-pressed', chosen);
    b.textContent = chosen ? 'Selected' : 'Subscribe';
    b.closest('.card').classList.toggle('selected', chosen);
  });

  const price = Number(button.dataset.price).toLocaleString('en-IN');
  result.textContent = `You chose the ${button.dataset.plan}: ₹${price} for 30 days.`;
}

buttons.forEach((b) => b.addEventListener('click', () => selectPlan(b)));