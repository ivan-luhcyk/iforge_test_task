namespace Backend.Models;

public class AuthSettings
{
    public string Username { get; init; } = string.Empty;
    public string Password { get; init; } = string.Empty;
    public string Token { get; init; } = string.Empty;
}

public class CorsSettings
{
    public string[] AllowedOrigins { get; init; } = Array.Empty<string>();
}
