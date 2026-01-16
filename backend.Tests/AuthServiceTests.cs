using Backend.Models;
using Backend.Services;
using Microsoft.Extensions.Options;
using Xunit;

namespace Backend.Tests;

public class AuthServiceTests
{
    [Fact]
    public void Authenticate_WithValidCredentials_ReturnsToken()
    {
        var options = Options.Create(new AuthSettings
        {
            Username = "admin",
            Password = "password",
            Token = "hardcoded-token-123"
        });
        var service = new AuthService(options);

        var result = service.Authenticate("admin", "password");

        Assert.True(result.IsValid);
        Assert.Equal("hardcoded-token-123", result.Token);
    }

    [Fact]
    public void Authenticate_WithInvalidCredentials_ReturnsInvalid()
    {
        var options = Options.Create(new AuthSettings
        {
            Username = "admin",
            Password = "password",
            Token = "hardcoded-token-123"
        });
        var service = new AuthService(options);

        var result = service.Authenticate("admin", "wrong");

        Assert.False(result.IsValid);
        Assert.Null(result.Token);
    }
}
