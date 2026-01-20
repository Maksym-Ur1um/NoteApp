    namespace NoteAppAPI.Models
    {
        public class Note
        {
            public int Id { get; set; }
            public required string Title { get; set; }
            public string? Description { get; set; }
            public DateTime CreatedAt { get; set; }
        }
    }
