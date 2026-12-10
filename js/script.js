document.addEventListener("DOMContentLoaded", () => {
  const menuModal = document.getElementById("menuModal");
  menuModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;
    document.getElementById("menuModalLabel").textContent = button.dataset.menu;
    document.getElementById("menuModalDesc").textContent = button.dataset.desc;
    document.getElementById("menuModalPrice").textContent = button.dataset.price;
  });

  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const name = document.getElementById("name").value.trim();
    const safeName = name.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
    feedback.innerHTML = `<div class="alert alert-success mb-0" role="status">Terima kasih, ${safeName}! Pesan kamu berhasil disiapkan. Ini merupakan simulasi formulir untuk tugas praktikum.</div>`;
    form.reset();
  });

  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => link.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    if (nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }));
});
