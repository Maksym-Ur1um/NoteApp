using NoteAppAPI.Data.Repositories;
using NoteAppAPI.Models;

namespace NoteAppAPI.Services
{
    public class NoteService : INoteService
    {
        private readonly INoteRepository _noteRepository;

        public NoteService(INoteRepository noteRepository)
        {
            _noteRepository = noteRepository;
        }

        public async Task AddNote(Note note)
        {
            await _noteRepository.AddNote(note);
        }

        public async Task DeleteNote(int id)
        {
            await _noteRepository.DeleteNote(id);
        }

        public async Task<List<Note>> GetAllNotes()
        {
            List<Note> notes = await _noteRepository.GetAllNotes();
            return notes;
        }

        public async Task<Note> GetNoteById(int id)
        {
            Note? note = await _noteRepository.GetNoteById(id);
            return note;
        }
        public async Task UpdateNote(Note note)
        {
            await _noteRepository.UpdateNote(note);
        }
    }
}
