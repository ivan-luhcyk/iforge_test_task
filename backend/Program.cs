using Backend.Models;
using Backend.Services;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.Configure<AuthSettings>(builder.Configuration.GetSection("Auth"));
builder.Services.Configure<CorsSettings>(builder.Configuration.GetSection("Cors"));

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        var corsSettings = builder.Configuration.GetSection("Cors").Get<CorsSettings>();
        var origins = corsSettings?.AllowedOrigins ?? Array.Empty<string>();
        policy.WithOrigins(origins)
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
builder.Services.AddSingleton<IAuthService, AuthService>();

var app = builder.Build();

app.UseCors("Frontend");
app.MapControllers();

app.Run();
