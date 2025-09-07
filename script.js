function openModal(imgSrc, title, price) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const caption = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = imgSrc;
  caption.innerHTML = `<b>${title}</b><br>${price}`;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}