using Backend.Models;
using Microsoft.Extensions.Options;

namespace Backend.Services;

public class AuthService : IAuthService
{
    private readonly AuthSettings _settings;

    public AuthService(IOptions<AuthSettings> options)
    {
        _settings = options.Value;
    }

    public AuthResult Authenticate(string username, string password)
    {
        if (username == _settings.Username && password == _settings.Password)
        {
            return new AuthResult(true, _settings.Token);
        }

        return new AuthResult(false, null);
    }
}
