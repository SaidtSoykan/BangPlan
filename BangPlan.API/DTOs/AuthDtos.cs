using System.ComponentModel.DataAnnotations;

namespace BangPlan.API.DTOs;

// Kayıt için gelen veri
public record RegisterDto(
    [Required] string FullName,
    [Required][EmailAddress] string Email,
    [Required][MinLength(6)] string Password
);

// Giriş için gelen veri
public record LoginDto(
    [Required] string Email,
    [Required] string Password
);

// 2FA Doğrulaması için gelen veri
public record TwoFactorDto(
    [Required] string Email,
    [Required] string Code
);