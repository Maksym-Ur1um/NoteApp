using AutoFixture;
using FluentAssertions;
using Moq;
using NoteAppAPI.Data.Repositories;
using NoteAppAPI.Models;
using NoteAppAPI.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace NoteAppTests
{
    public class NoteServiceTests
    {
        private readonly IFixture _fixture;
        private readonly Mock<INoteRepository> _mockRepository;
        private readonly NoteService _noteService;

        public NoteServiceTests()
        {
            _fixture = new Fixture();
            _mockRepository = new Mock<INoteRepository>();
            _noteService = new NoteService(_mockRepository.Object);
        }

        [Fact]
        public async Task GetAllNotes_ShouldReturnListFromRepository()
        {
            var expectedNotes = _fixture.CreateMany<Note>(3).ToList();
            _mockRepository
                .Setup(repo => repo.GetAllNotes())
                .ReturnsAsync(expectedNotes);

            var result = await _noteService.GetAllNotes();

            result.Should().NotBeNull()
                .And.HaveCount(3)
                .And.BeEquivalentTo(expectedNotes);
        }

        [Fact]
        public async Task GetNoteById_WhenNoteExists_ShouldReturnNote()
        {
            var expectedNote = _fixture.Create<Note>();
            int noteId = expectedNote.Id;

            _mockRepository
                .Setup(repo => repo.GetNoteById(noteId))
                .ReturnsAsync(expectedNote);

            var result = await _noteService.GetNoteById(noteId);

            result.Should().NotBeNull();
            result.Id.Should().Be(noteId);
            result.Title.Should().Be(expectedNote.Title);
        }

        [Fact]
        public async Task AddNote_ShouldCallRepositoryWithCorrectData()
        {
            var noteToCreate = _fixture.Create<Note>();

            await _noteService.AddNote(noteToCreate);

            _mockRepository.Verify(repo => repo.AddNote(noteToCreate), Times.Once);
        }

        [Fact]
        public async Task DeleteNote_ShouldInvokeRepositoryDelete()
        {
            var noteId = _fixture.Create<int>();

            await _noteService.DeleteNote(noteId);

            _mockRepository.Verify(repo => repo.DeleteNote(noteId), Times.Once);
        }
    }
}
