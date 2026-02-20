using System.ComponentModel.DataAnnotations;
namespace NoteAppAPI.Models
{
    public class Note
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Title is required")]
        [MaxLength(100, ErrorMessage = "Title cannot exceed 100 characters")]
        public required string Title { get; set; }
        [MaxLength(1000, ErrorMessage = "Description cannot exceed 1000 characters")]
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
