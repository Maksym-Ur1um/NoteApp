    using NoteAppAPI.Models;

    namespace NoteAppAPI.Services
    {
        public interface INoteService
        {
            Task AddNote(Note note);
            Task<List<Note>> GetAllNotes();
            Task<Note?> GetNoteById(int id);
            Task UpdateNote(Note note);
            Task DeleteNote(int id);
        }
    }
