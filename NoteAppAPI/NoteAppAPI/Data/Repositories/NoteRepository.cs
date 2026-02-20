using Microsoft.EntityFrameworkCore;
using NoteAppAPI.Data;
using NoteAppAPI.Models;

namespace NoteAppAPI.Data.Repositories
{
    public class NoteRepository : INoteRepository
    {
        private readonly NotesDbContext _dbContext;

        public NoteRepository(NotesDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task AddNote(Note note)
        {
            await _dbContext.Notes.AddAsync(note);
            await _dbContext.SaveChangesAsync();
        }

        public async Task DeleteNote(int id)
        {
            Note? note = await _dbContext.Notes.FirstOrDefaultAsync(x => x.Id == id);
            if (note != null)
            {
                _dbContext.Notes.Remove(note);
                await _dbContext.SaveChangesAsync();
            }
        }

        public async Task<List<Note>> GetAllNotes()
        {
            List<Note> notes = await _dbContext.Notes.AsNoTracking().ToListAsync();
            return notes;
        }

        public async Task<Note?> GetNoteById(int id)
        {
            Note? note = await _dbContext.Notes.FirstOrDefaultAsync(x => x.Id == id);
            return note;
        }

        public async Task UpdateNote(Note note)
        {
            _dbContext.Notes.Update(note);
            await _dbContext.SaveChangesAsync();
        }
    }
}
