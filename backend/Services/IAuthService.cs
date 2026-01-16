namespace Backend.Services;

public interface IAuthService
{
    AuthResult Authenticate(string username, string password);
}

public record AuthResult(bool IsValid, string? Token);
