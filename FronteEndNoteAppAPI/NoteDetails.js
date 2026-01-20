const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);

const id = urlParams.get("id");

const noteTitle = document.getElementById("note-title");

const noteDescription = document.getElementById("note-description");

const getNoteById = async (id) => {
  const response = await fetch(`https://localhost:7234/api/Note/${id}`, {
    method: "GET",
  });

  const note = await response.json();

  noteTitle.value = note.title;

  noteDescription.value = note.description;

  document.title = noteTitle.value;
};

getNoteById(id);

const editBtn = document.getElementById("editBtn");

editBtn.addEventListener("click", async () => {
  const title = noteTitle.value;

  const description = noteDescription.value;

  const editedNote = {
    title: title,

    description: description,

    id: id,
  };

  await fetch(`https://localhost:7234/api/Note/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },

    body: JSON.stringify(editedNote),
  });

  window.location.href = "Notes.html";
});
А;
