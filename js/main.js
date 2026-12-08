const preloader = document.getElementById("preloader");
const preloaderPercent = document.getElementById("preloaderPercent");
const progressFill = document.getElementById("progressFill");

let progress = 0;
const loaderTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 14) + 8;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loaderTimer);
    setTimeout(() => preloader && preloader.classList.add("done"), 250);
  }
  if (preloaderPercent) preloaderPercent.textContent = `${progress}%`;
  if (progressFill) progressFill.style.width = `${progress}%`;
}, 90);

const tiltCard = document.getElementById("tiltCard");
if (tiltCard) {
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    const target = document.getElementById(`tab-${btn.dataset.tab}`);
    if (target) target.classList.add("active");
  });
});

const modal = document.getElementById("detailModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");
document.querySelectorAll(".open-detail").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (modalTitle) modalTitle.textContent = btn.dataset.title;
    if (modalDesc) modalDesc.textContent = btn.dataset.desc;
    if (modal) modal.classList.remove("hidden");
  });
});
if (closeModal && modal) closeModal.addEventListener("click", () => modal.classList.add("hidden"));
if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Pesan tercatat di halaman ini.";
    contactForm.reset();
  });
}

const addCommentBtn = document.getElementById("addCommentBtn");
const commentList = document.getElementById("commentList");
if (addCommentBtn && commentList) {
  addCommentBtn.addEventListener("click", () => {
    const author = document.getElementById("commentAuthor").value.trim() || "Anonim";
    const text = document.getElementById("commentText").value.trim();
    if (!text) return;
    const item = document.createElement("div");
    item.className = "comment-item";
    item.innerHTML = `<strong>${author}</strong><p>${text}</p>`;
    commentList.prepend(item);
    document.getElementById("commentText").value = "";
  });
}
