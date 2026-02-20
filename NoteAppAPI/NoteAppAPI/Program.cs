using Microsoft.EntityFrameworkCore;
using NoteAppAPI.Data;
using NoteAppAPI.Data.Repositories;
using NoteAppAPI.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<NotesDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("NoteAppConnection"));
});

builder.Services.AddControllers();

builder.Services.AddScoped<INoteRepository, NoteRepository>();
builder.Services.AddScoped<INoteService, NoteService>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if(app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseRouting();

app.UseCors(policy =>
{
    policy.WithOrigins(
            "http://localhost:5500",
            "http://127.0.0.1:5500"
        )
    .AllowAnyMethod()
    .AllowAnyHeader();
});

app.MapControllers();

app.Run();
