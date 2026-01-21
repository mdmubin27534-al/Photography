console.log("Script loaded");

fetch("data.json")
  .then(res => res.json())
  .then(data => {
    console.log("JSON loaded", data);

    const categoryDiv = document.getElementById("categoryGallery");
    if (!categoryDiv) {
      console.error("categoryGallery div not found");
      return;
    }

    data.categories.forEach(cat => {
      const card = document.createElement("div");
      card.className = "category-card";

      card.innerHTML = `
        <img src="${cat.cover}">
        <h3>${cat.name}</h3>
      `;

      card.addEventListener("click", () => showCategory(cat));
      categoryDiv.appendChild(card);
    });
  })
  .catch(err => console.error("Fetch error:", err));

function showCategory(category) {
  const section = document.getElementById("photo-section");
  const title = document.getElementById("categoryTitle");
  const gallery = document.getElementById("photoGallery");

  section.style.display = "block";
  title.innerText = category.name;
  gallery.innerHTML = "";

  category.images.forEach(img => {
    const image = document.createElement("img");
    image.src = img;
    gallery.appendChild(image);
  });

  section.scrollIntoView({ behavior: "smooth" });
}
