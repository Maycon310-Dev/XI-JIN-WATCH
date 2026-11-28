
using Microsoft.AspNetCore.Mvc;
using Npgsql;

namespace RelogiosStoreAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        private readonly string _connectionString;

        public ProdutosController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("Supabase")!;
        }

        [HttpGet]
        public async Task<IActionResult> ListarProdutos()
        {
            await using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();

            var sql = "SELECT id, nome, descricao, preco, imagem FROM produtos";

            await using var command = new NpgsqlCommand(sql, connection);
            await using var reader = await command.ExecuteReaderAsync();

            var produtos = new List<object>();

            while (await reader.ReadAsync())
            {
                produtos.Add(new
                {
                    id = reader.GetInt32(0),
                    nome = reader.GetString(1),
                    descricao = reader.GetString(2),
                    preco = reader.GetDecimal(3),
                    imagem = reader.IsDBNull(4) ? null : reader.GetString(4)
                });
            }

            return Ok(produtos);
        }
    }
}
