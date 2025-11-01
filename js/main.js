document.getElementById("buscador").addEventListener("keyup", () => {
  let filtro = document.getElementById("buscador").value.toLowerCase();
  let items = document.querySelectorAll(".item");

  items.forEach(item => {
    let texto = item.textContent.toLowerCase();
    item.style.display = texto.includes(filtro) ? "" : "none";
  });
});
