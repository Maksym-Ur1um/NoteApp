using Microsoft.AspNetCore.Mvc;
using NoteAppAPI.Models;
using NoteAppAPI.Services;
using System.Threading.Tasks;

namespace NoteAppAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NoteController : ControllerBase
    {
        private readonly INoteService _noteService;

        public NoteController(INoteService noteService)
        {
            _noteService = noteService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllNotes()
        {
            List<Note> notes = await _noteService.GetAllNotes();
            return Ok(notes);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetNoteById(int id)
        {
            Note? note = await _noteService.GetNoteById(id);
            if (note == null)
            {
                return NotFound($"Note with ID {id} not found.");
            }
            return Ok(note);
        }
        [HttpPost]
        public async Task<IActionResult> AddNote([FromBody]Note note)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            note.CreatedAt = DateTime.UtcNow;
            await _noteService.AddNote(note);
            return CreatedAtAction(nameof(GetNoteById), new { id = note.Id }, note);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateNote(int id, [FromBody] Note note)
        {
            if(id != note.Id)
            {
                return BadRequest();
            }
            await _noteService.UpdateNote(note);
            return Ok();
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNote(int id)
        {
            await _noteService.DeleteNote(id);
            return Ok();
        }
    }
}
