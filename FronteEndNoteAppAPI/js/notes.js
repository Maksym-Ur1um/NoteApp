import { notesApi } from "./api/noteApi.js";

document.addEventListener("DOMContentLoaded", async () => {
  const notesContainer = document.getElementById("notesContainer");
  const Title = document.getElementById("title");
  const Description = document.getElementById("description");
  const CreateButton = document.getElementById("createBtn");
  
  const escapeHTML = (str) => {
    if (!str) return "";

    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  };

  const renderNotes = async () => {
    const notes = await notesApi.getAll();
    
    let htmlString = "";

    notes.forEach((note) => {
      const safeTitle = escapeHTML(note.title);
      const safeDescription = escapeHTML(note.description);

      htmlString += `<div class="note-card" data-id="${note.id}">
          <strong>${safeTitle}</strong>
          <p class="note-description low-opacity">${safeDescription}</p>
          <small>Date: ${new Date(note.createdAt).toLocaleDateString()}</small>
          <span class="delete-btn">Delete</span>
        </div>`;
    });

    notesContainer.innerHTML = htmlString;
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

  Title.addEventListener("input", () => {
    Title.classList.remove("title-error");
  });

  CreateButton.addEventListener("click", async () => {
    if (Title.value.trim() === "") {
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
    } catch {
      return;
    }
  });

  renderNotes();
});