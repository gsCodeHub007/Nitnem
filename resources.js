const resources = [
    {
        title: "ਧਨ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ",
        desc: "The Guru Granth Sahib Ji contains spiritual teachings...",
        img: "assests/images/Sri_Guru_Granth_Sahib_Nishan.jpg",
        pdf: "assets/resources/pdf/guru1.pdf"
    },
    {
        title: "ਧਨ ਸਰਬਲੋਹ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ",
        desc: "The Sarabloh Granth is a sacred Sikh text...",
        img: "assests/images/Sarabloh_Granth.jpg",
        pdf: "assets/resources/pdf/guru2.pdf"
    },
    {
        title: "ਧਨ ਦਸਮ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ",
        desc: "This Granth contains writings of Guru Gobind Singh Ji...",
        img: "assests/images/dasam-granth.jpg",
        pdf: "assets/resources/pdf/guru3.pdf"
    },
    {
        title: "ਜਨਮਸਾਖੀ ਭਾਈ ਬਾਲਾ ਜੀ ਵਾਲੀ",
        desc: "Janamsakhis narrate the life of Guru Nanak Dev Ji...",
        img: "assests/images/janamsakhi.jpg",
        pdf: "assets/resources/pdf/janamsakhi.pdf"
    },
    {
        title: "ਬ੍ਰਹਮ ਕਵਚ",
        desc: "Brahm Kavach is a spiritual composition...",
        img: "assests/images/Brahm-kavach.jpg",
        pdf: "assets/resources/pdf/kavach.pdf"
    }
];

const container = document.getElementById("resourcesContainer");

// Load all cards
resources.forEach((r, index) => {
    container.innerHTML += `
        <div class="resource-card">
            <img class="card-img" src="${r.img}">
            <div class="card-right">
                <h2 class="card-title">${r.title}</h2>
                <p class="card-desc">${r.desc}</p>
                <button class="learn-more-btn" onclick="openModal(${index})">Learn More</button>
            </div>
        </div>
    `;
});

// MODAL LOGIC
const modal = document.getElementById("resourceModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPreview = document.getElementById("modalPreview");
const modalDownload = document.getElementById("modalDownload");

function openModal(i) {
    modal.style.display = "flex";
    modalImg.src = resources[i].img;
    modalTitle.innerText = resources[i].title;
    modalDesc.innerText = resources[i].desc;
    modalPreview.href = resources[i].pdf;
    modalDownload.href = resources[i].pdf;
    modalDownload.download = resources[i].title + ".pdf";
}

document.getElementById("closeModal").onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target == modal) modal.style.display = "none"; };
