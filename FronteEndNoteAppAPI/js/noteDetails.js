import { notesApi } from "./api/noteApi.js";

const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);

const id = urlParams.get("id");
const noteTitle = document.getElementById("note-title");
const noteDescription = document.getElementById("note-description");

const loadData = async () => {
  const note = await notesApi.getById(id);
  noteTitle.value = note.title;
  noteDescription.value = note.description;
};

loadData();

const editBtn = document.getElementById("editBtn");
editBtn.addEventListener("click", async () => {
  const title = noteTitle.value;
  const description = noteDescription.value;
  await notesApi.editNote(id, title, description);
  window.location.href = "notes.html";
});
