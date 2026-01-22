using Microsoft.AspNetCore.Identity;

namespace BangPlan.API.Models;

public class ApplicationUser : IdentityUser
{
    // Standart IdentityUser içinde UserName, Email, PasswordHash zaten var.
    // Ekstra alan istersen buraya ekleyebilirsin (Örn: Ad, Soyad)
    public string FullName { get; set; } = string.Empty;
}