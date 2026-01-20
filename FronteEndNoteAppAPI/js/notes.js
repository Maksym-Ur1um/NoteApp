import { notesApi } from "./api/noteApi.js";

const notesContainer = document.getElementById("notesContainer");

const renderNotes = async () => {
  const notes = await notesApi.getAll();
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

notesContainer.addEventListener("click", async (event) => {
  const deleteBtn = event.target.closest(".delete-btn");
  const noteCard = event.target.closest(".note-card");
  if (deleteBtn) {
    event.stopPropagation();

    const noteId = deleteBtn.closest(".note-card").dataset.id;

    await notesApi.deleteNote(noteId);
    renderNotes();
  } else if (noteCard) {
    const noteId = noteCard.dataset.id;

    window.location.href = `noteDetails.html?id=${noteId}`;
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
  try {
    await notesApi.createNote(title, description);
    renderNotes();

    Title.value = "";
    Description.value = "";
  } 
  catch {
    return;
  }
});
