using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BangPlan.API.DTOs;
using BangPlan.API.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace BangPlan.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;
    private readonly IConfiguration _configuration;

    // Program.cs'de kullandığımız anahtarın aynısı!
    // Normalde appsettings.json'dan çekilmeli ama development için burada sabitliyoruz.
    private const string JWT_KEY = "BuCokGizliVeUzunBirAnahtarKelimeOlmali123456!!";
    private const string JWT_ISSUER = "bangplan-api";
    private const string JWT_AUDIENCE = "bangplan-ui";

    public AuthController(
        UserManager<ApplicationUser> userManager, 
        SignInManager<ApplicationUser> signInManager,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _configuration = configuration;
    }

    // --- 1. KAYIT OLMA ---
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var user = new ApplicationUser
        {
            UserName = model.Email, // Username olarak Email kullanıyoruz
            Email = model.Email,
            FullName = model.FullName
        };

        var result = await _userManager.CreateAsync(user, model.Password);

        if (result.Succeeded)
        {
            return Ok(new { message = "Kayıt başarılı! Giriş yapabilirsiniz." });
        }

        return BadRequest(result.Errors);
    }

    // --- 2. GİRİŞ YAPMA ---
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto model)
    {
        var user = await _userManager.FindByEmailAsync(model.Email);
        if (user == null) return Unauthorized("Kullanıcı bulunamadı.");

        // Şifre kontrolü
        var result = await _signInManager.CheckPasswordSignInAsync(user, model.Password, false);

        if (!result.Succeeded) return Unauthorized("Şifre hatalı.");

        // Şifre doğruysa Token üret
        var token = GenerateJwtToken(user);

        return Ok(new 
        { 
            token = token,
            user = new { user.FullName, user.Email }
        });
    }

    // --- 3. 2FA KURULUM (AUTHENTICATOR KEY ÜRETME) ---
    [HttpPost("2fa/setup")]
    public async Task<IActionResult> SetupTwoFactor([FromBody] LoginDto model)
    {
        var user = await _userManager.FindByEmailAsync(model.Email);
        if (user == null) return NotFound();

        // Daha önce key yoksa üretir, varsa eskisini getirir
        var key = await _userManager.GetAuthenticatorKeyAsync(user);
        if (string.IsNullOrEmpty(key))
        {
            await _userManager.ResetAuthenticatorKeyAsync(user);
            key = await _userManager.GetAuthenticatorKeyAsync(user);
        }

        // Frontend'in QR kod oluşturması için bu string'i döneceğiz
        // Format: otpauth://totp/BangPlan:user@email.com?secret=KEY&issuer=BangPlan
        var qrCodeUri = $"otpauth://totp/BangPlan:{user.Email}?secret={key}&issuer=BangPlan&digits=6";

        return Ok(new { secretKey = key, qrCodeUri });
    }

    // --- 4. 2FA AKTİFLEŞTİRME VE DOĞRULAMA ---
    [HttpPost("2fa/verify")]
    public async Task<IActionResult> VerifyTwoFactor([FromBody] TwoFactorDto model)
    {
        var user = await _userManager.FindByEmailAsync(model.Email);
        if (user == null) return NotFound();

        // Telefondan gelen kodu doğrula
        // Koddaki boşlukları ve tireleri temizle
        var verificationCode = model.Code.Replace(" ", string.Empty).Replace("-", string.Empty);

        var is2faTokenValid = await _userManager.VerifyTwoFactorTokenAsync(
            user, _userManager.Options.Tokens.AuthenticatorTokenProvider, verificationCode);

        if (!is2faTokenValid)
        {
            return BadRequest("Kod geçersiz veya süresi dolmuş.");
        }

        // Kodu doğru girdiyse 2FA'yı kalıcı olarak aktifleştir
        await _userManager.SetTwoFactorEnabledAsync(user, true);

        return Ok(new { message = "2FA başarıyla aktifleştirildi!" });
    }

    // --- YARDIMCI METOD: TOKEN ÜRETİCİ ---
    private string GenerateJwtToken(ApplicationUser user)
    {
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id),
            new Claim(JwtRegisteredClaimNames.Email, user.Email ?? ""),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new Claim("FullName", user.FullName)
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(JWT_KEY));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expires = DateTime.Now.AddDays(7);

        var token = new JwtSecurityToken(
            JWT_ISSUER,
            JWT_AUDIENCE,
            claims,
            expires: expires,
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}