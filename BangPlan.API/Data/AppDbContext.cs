using BangPlan.API.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore; // <-- Bu kütüphane eklendi
using Microsoft.EntityFrameworkCore;

namespace BangPlan.API.Data;

// DİKKAT: DbContext yerine IdentityDbContext<ApplicationUser> kullanıyoruz
public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<TodoItem> TodoItems { get; set; }
}