/* contact.js – Contact page: validation + save message to localStorage */
(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) { form.querySelector(":invalid").focus(); return; }

    const msgs = PF.store.get("pf_messages", []);
    msgs.unshift({
      name: form.cname.value.trim(), email: form.cemail.value.trim(),
      subject: form.subject.value, message: form.message.value.trim(), at: new Date().toISOString()
    });
    PF.store.set("pf_messages", msgs);

    form.reset(); form.classList.remove("was-validated");
    PF.toast("Message sent! We'll reply within one working day.");
    /* To send real emails later: post this data to Formspree / Netlify Forms / your own API. */
  });
})();
