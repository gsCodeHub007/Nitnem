// Auto-load all images from assests/media/

const totalImages = 34; // set any number, unlimited support
const folder = "assests/media/";
const mediaGrid = document.getElementById("mediaGrid");

for (let i = 1; i <= totalImages; i++) {
    let img = document.createElement("img");
    img.src = `${folder}${i}.jpg`; // example: 1.jpg, 2.jpg, 3.jpg
    img.onerror = () => img.style.display = "none"; // hide missing files
    img.onclick = () => openPopup(img.src);
    mediaGrid.appendChild(img);
}

// POPUP FUNCTIONS
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const closePopupBtn = document.getElementById("closePopup");

function openPopup(src) {
    popupImg.src = src;
    popup.style.display = "flex";
}

closePopupBtn.onclick = () => popup.style.display = "none";
popup.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
};
