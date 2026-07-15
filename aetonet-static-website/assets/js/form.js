/* =========================================================
   CONTACT FORM VALIDATION + FORMSPREE SUBMISSION
   Replace YOUR_FORM_ID in contact.html with a real Formspree ID.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("projectInquiryForm");
  if (!form) return;

  const status = document.getElementById("formStatus");
  const submit = form.querySelector('button[type="submit"]');

  function setError(field, message) {
    const output = document.getElementById(`${field.id}Error`);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (output) output.textContent = message;
  }

  function validate() {
    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
      const value = field.value.trim();
      let message = value ? "" : "This field is required.";
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = "Enter a valid email address.";
      }
      setError(field, message);
      if (message) valid = false;
    });
    return valid;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    if (!validate()) {
      status.textContent = "Please correct the highlighted fields.";
      status.classList.add("is-visible", "is-error");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      status.textContent = "Thank you. Your project inquiry has been sent.";
      status.classList.add("is-visible", "is-success");
    } catch (error) {
      console.error(error);
      status.textContent = "Message not sent. Confirm the Formspree ID and try again.";
      status.classList.add("is-visible", "is-error");
    } finally {
      submit.disabled = false;
      submit.textContent = "Send Project Inquiry";
    }
  });
});
