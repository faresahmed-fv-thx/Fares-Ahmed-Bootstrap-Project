// إدارة التحقق والإرسال لنموذج التواصل
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    bootstrap.Toast.getOrCreateInstance(
      document.getElementById('success-toast')
    ).show();
    form.reset();
  });
});
