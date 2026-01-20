const getNotes = async () => {
  const response = await fetch("https://localhost:7234/api/Note");

  const result = await response.json();

  return result;
};

const notesContainer = document.getElementById("notesContainer");

const renderNotes = async () => {
  const notes = await getNotes();

  notesContainer.innerHTML = "";

  notes.forEach((note) => {
    const result = `<div class="note-card" data-id="${note.id}">

        <strong>${note.title}</strong>

        <p class="note-description low-opacity">${note.description}</p>

        <small>Date: ${new Date(note.createdAt).toLocaleDateString()}</small>

        <span class="delete-btn">Delete</span>

      </div>`;

    notesContainer.innerHTML += result;
  });
};

const deleteNote = async (id) => {
  await fetch(`https://localhost:7234/api/Note/${id}`, {
    method: "DELETE",
  });

  renderNotes();
};

notesContainer.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".delete-btn");

  const noteCard = event.target.closest(".note-card");

  if (deleteBtn) {
    event.stopPropagation();

    const noteId = deleteBtn.closest(".note-card").dataset.id;

    deleteNote(noteId);
  } else if (noteCard) {
    const noteId = noteCard.dataset.id;

    window.location.href = `Note.html?id=${noteId}`;
  }
});

renderNotes();

const Title = document.getElementById("title");

Title.addEventListener("input", () => {
  Title.classList.remove("title-error");
});

const Description = document.getElementById("description");

const CreateButton = document.getElementById("createBtn");

CreateButton.addEventListener("click", async () => {
  if (Title.value == "") {
    Title.placeholder = "Enter the title";

    Title.classList.add("title-error");

    return;
  }

  const title = Title.value;

  const description = Description.value;

  const newNote = {
    title: title,

    description: description,
  };

  try {
    await fetch("https://localhost:7234/api/Note", {
      method: "POST",

      headers: {
        "Content-Type": "application/json;charset=utf-8",
      },

      body: JSON.stringify(newNote),
    });

    renderNotes();

    Title.value = "";

    Description.value = "";
  } catch {
    return;
  }
});
