using BangPlan.API.Data;
using BangPlan.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BangPlan.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    private readonly AppDbContext _context;

    public TodoController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/todo
    [HttpGet]
    public async Task<IActionResult> GetTodos()
    {
        var todos = await _context.TodoItems
                                  .OrderByDescending(t => t.CreatedAt)
                                  .ToListAsync();
        return Ok(todos);
    }

    // POST: api/todo
    [HttpPost]
    public async Task<IActionResult> CreateTodo([FromBody] TodoItem todo)
    {
        // Basit validasyon
        if (string.IsNullOrWhiteSpace(todo.Title))
            return BadRequest("Başlık boş olamaz.");

        // ID ve Tarih'i biz yönetelim, client göndermesin
        todo.Id = 0; 
        todo.CreatedAt = DateTime.UtcNow;

        _context.TodoItems.Add(todo);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTodos), new { id = todo.Id }, todo);
    }

    // PUT: api/todo/5 (Tamamlama işlemi için)
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTodo(int id, [FromBody] TodoItem updatedTodo)
    {
        var todo = await _context.TodoItems.FindAsync(id);
        if (todo == null) return NotFound();

        todo.IsCompleted = updatedTodo.IsCompleted;
        todo.Title = updatedTodo.Title;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: api/todo/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTodo(int id)
    {
        var todo = await _context.TodoItems.FindAsync(id);
        if (todo == null) return NotFound();

        _context.TodoItems.Remove(todo);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}