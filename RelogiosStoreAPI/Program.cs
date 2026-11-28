using Npgsql;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var connectionString = builder.Configuration.GetConnectionString("Supabase");
Console.WriteLine(
    string.IsNullOrEmpty(connectionString)
    ? "CONEXAO NAO ENCONTRADA"
    : "CONFIGURACAO DE CONEXAO ENCONTRADA"
);

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapGet("/api/teste-conexao", async () =>
{
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    return Results.Ok("Conexão com o banco de dados estabelecida com sucesso!");
});

app.Run();
