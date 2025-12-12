const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalMsg = document.getElementById("modalMsg");
const counter = document.getElementById("counter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const flipBtn = document.getElementById("flipBtn");

const flipCard = document.getElementById("flipCard");
const faceImage = document.getElementById("faceImage");
const faceMessage = document.getElementById("faceMessage");

const items = [...document.querySelectorAll(".card-item")];
let currentIndex = 0;

function showImage(){
  faceImage.classList.add("active");
  faceMessage.classList.remove("active");
}

function showMessage(){
  faceImage.classList.remove("active");
  faceMessage.classList.add("active");
}

function openModal(index){
  currentIndex = index;
  const el = items[currentIndex];

  modalImg.src = el.dataset.img || "";
  modalTitle.textContent = el.dataset.title || "";
  modalMsg.textContent = el.dataset.msg || "";

  counter.textContent = `${currentIndex + 1} / ${items.length}`;

  // Siempre abrir mostrando la imagen
  showImage();

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function next(){
  openModal((currentIndex + 1) % items.length);
}

function prev(){
  openModal((currentIndex - 1 + items.length) % items.length);
}

function toggleFace(){
  if (faceImage.classList.contains("active")) {
    showMessage();
  } else {
    showImage();
  }
}

// Click en miniaturas
items.forEach((btn, i) => {
  btn.addEventListener("click", () => openModal(i));
});

// Cerrar (backdrop o botón X)
modal.addEventListener("click", (e) => {
  if (e.target.matches("[data-close]")) closeModal();
});

// Botones
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
flipBtn.addEventListener("click", toggleFace);

// Click en la card grande (imagen o mensaje)
flipCard.addEventListener("click", toggleFace);

// Teclado
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("show")) return;

  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
  if (e.key === " " || e.key === "Enter") toggleFace();
});



const questions = document.querySelectorAll("[data-question]");
const giftModal = document.getElementById("giftModal");
const closeGift = document.getElementById("closeGift");

// Escuchar cambios en TODOS los radios
document.addEventListener("change", () => {
  checkQuestions();
});

function checkQuestions(){
  let answered = 0;

  questions.forEach(q => {
    if (q.querySelector("input[type='radio']:checked")) {
      answered++;
    }
  });

  // Si todas las preguntas tienen UNA respuesta
  if (answered === questions.length) {
    giftModal.classList.add("show");
  }
}

closeGift.addEventListener("click", () => {
  giftModal.classList.remove("show");
});
