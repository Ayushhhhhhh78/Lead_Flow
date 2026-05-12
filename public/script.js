const form = document.getElementById('leadForm');
const submitBtn = document.getElementById('submitBtn');
const overlay = document.getElementById('overlay');

let isSubmitting = false;

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (isSubmitting) return;
  isSubmitting = true;

  submitBtn.disabled = true;
  submitBtn.innerText = "Sending...";

  const formData = new FormData(form);

  const data = {
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    requirement: formData.get('requirement')
  };

  try {
    const res = await fetch('/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      overlay.style.display = "flex";
      form.reset();

      setTimeout(() => {
        overlay.style.display = "none";
      }, 4000);

    } else {
      alert("Server error");
    }

  } catch (err) {
    alert("Network error");
  }

  submitBtn.disabled = false;
  submitBtn.innerText = "Send Enquiry";
  isSubmitting = false;
});

function closePopup() {
  overlay.style.display = "none";
}