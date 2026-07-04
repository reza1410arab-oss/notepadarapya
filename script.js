// ======================================
// NOTEPAD ARAP
// ======================================

const noteInput = document.getElementById("noteInput");
const addNote = document.getElementById("addNote");
const noteList = document.getElementById("noteList");
const search = document.getElementById("search");

// ======================
// LocalStorage
// ======================

let notes = JSON.parse(localStorage.getItem("notesArap")) || [
    "Tetap semangat ya bosku, jangan mudah menyerah bosku.",
    "Semua tergantung hoki masing-masing ya bosku.",
    "Jangan pesimis bosku, yakinlah bosku pasti bisa menang.",
    "Kalau lagi kurang hoki jangan putus asa bosku.",
    "Bosku jangan anggap kekalahan itu akhir.",
    "Semoga hari ini JP besar bosku."
];

function saveNotes() {
    localStorage.setItem("notesArap", JSON.stringify(notes));
}

// ======================
// Render
// ======================

function render(data = notes) {

    noteList.innerHTML = "";

    if (data.length === 0) {

        noteList.innerHTML = `
        <div class="empty">
            Tidak ada catatan.
        </div>
        `;

        return;
    }

    data.forEach((text, index) => {

        const card = document.createElement("div");

        card.className = "note";

        card.innerHTML = `

            <div class="number">${index + 1}</div>

            <div class="text">
                ${text}
            </div>

            <button class="copyBtn">
                <i class="fa-solid fa-copy"></i>
            </button>

            <button class="deleteBtn">
                <i class="fa-solid fa-xmark"></i>
            </button>

        `;

        // Copy
        card.querySelector(".copyBtn").onclick = () => {

            navigator.clipboard.writeText(text);

            showToast("✔ Berhasil disalin");

        };

        // Delete
        card.querySelector(".deleteBtn").onclick = () => {

            card.style.opacity = "0";
            card.style.transform = "translateX(40px)";

            setTimeout(() => {

                notes.splice(index, 1);

                saveNotes();

                render();

            }, 250);

        };

        noteList.appendChild(card);

    });

}

// ======================
// Tambah
// ======================

addNote.onclick = () => {

    const text = noteInput.value.trim();

    if (text === "") return;

    notes.unshift(text);

    saveNotes();

    noteInput.value = "";

    render();

};

// Enter untuk tambah catatan
noteInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault();

        addNote.click();

    }

});

// ======================
// Search
// ======================

search.onkeyup = () => {

    const key = search.value.toLowerCase();

    const hasil = notes.filter(note =>
        note.toLowerCase().includes(key)
    );

    render(hasil);

};

// ======================
// Toast
// ======================

function showToast(text) {

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = text;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 20);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 1800);

}

// ======================
// Render Pertama
// ======================

render();