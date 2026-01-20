const BASE_URL = "https://localhost:7234/api/Note";

export const notesApi = {
  async getAll() {
    const response = await fetch(BASE_URL);
    return await response.json();
  },

  async getById(id) {
    const response = await fetch(`${BASE_URL}/${id}`);
    return await response.json();
  },

  async createNote(title, description) {
    const note = {title, description}
    await fetch(BASE_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json;charset=utf-8",
      },

      body: JSON.stringify(note),
    });
  },

  async deleteNote(id) {
    await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });
  },

  async editNote(id, title, description) {
    const updatedNote = {id, title, description}
    await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json;charset=utf-8"
        },
        body: JSON.stringify(updatedNote)
    });
  }
};
