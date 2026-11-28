
using Microsoft.AspNetCore.Mvc;
using Npgsql;
using RelogiosStoreAPI.Models;

namespace RelogiosStoreAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ComprasController : ControllerBase
    {
        private readonly string _connectionString;

        public ComprasController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("Supabase")!;
        }

        [HttpPost] //Define que o endpoint recebe requisições POST.
        public async Task<IActionResult> RegistrarCompra([FromBody] Compra compra)
        {
            if (string.IsNullOrWhiteSpace(compra.Cliente) ||
                compra.Cliente.Length > 100 ||
                compra.Itens == null ||
                compra.Itens.Count == 0)
            {
                return BadRequest("Dados da compra inválidos.");
            }

            if (compra.Itens.Any(item =>
                item.ProdutoId <= 0 || item.Quantidade <= 0))
            {
                return BadRequest("Produto ou quantidade inválidos.");
            }

            await using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();

            await using var transaction = await connection.BeginTransactionAsync();

            try
            {
                decimal valorTotal = 0;

                // Busca os preços diretamente no banco
                foreach (var item in compra.Itens)
                {
                    var sqlPreco = "SELECT preco FROM produtos WHERE id = @id";

                    await using var commandPreco = new NpgsqlCommand(
                        sqlPreco, connection, transaction);

                    commandPreco.Parameters.AddWithValue("@id", item.ProdutoId);

                    var resultado = await commandPreco.ExecuteScalarAsync(); //Retorna um único valor, como o ID da compra.

                    if (resultado == null || resultado == DBNull.Value)
                    {
                        await transaction.RollbackAsync();
                        return NotFound($"Produto {item.ProdutoId} não encontrado.");
                    }

                    item.PrecoUnitario = Convert.ToDecimal(resultado);

                    valorTotal += item.PrecoUnitario * item.Quantidade;
                }

                // Registra a compra
                var sqlCompra = @"
                    INSERT INTO compras (cliente, valor_total)
                    VALUES (@cliente, @valor_total)
                    RETURNING id";

                await using var commandCompra = new NpgsqlCommand(
                    sqlCompra, connection, transaction);

                commandCompra.Parameters.AddWithValue("@cliente", compra.Cliente);
                commandCompra.Parameters.AddWithValue("@valor_total", valorTotal);

                var compraId = Convert.ToInt32(
                    await commandCompra.ExecuteScalarAsync());

                // Registra os itens da compra
                foreach (var item in compra.Itens)
                {
                    var sqlItem = @"
                        INSERT INTO itens_compra
                        (compra_id, produto_id, quantidade, preco_unitario)
                        VALUES
                        (@compra_id, @produto_id, @quantidade, @preco_unitario)";

                    await using var commandItem = new NpgsqlCommand(
                        sqlItem, connection, transaction);

                    commandItem.Parameters.AddWithValue("@compra_id", compraId);
                    commandItem.Parameters.AddWithValue("@produto_id", item.ProdutoId);
                    commandItem.Parameters.AddWithValue("@quantidade", item.Quantidade);
                    commandItem.Parameters.AddWithValue("@preco_unitario", item.PrecoUnitario);

                    await commandItem.ExecuteNonQueryAsync();
                }

                await transaction.CommitAsync();

                return Ok(new
                {
                    mensagem = "Compra registrada com sucesso!",
                    compraId,
                    cliente = compra.Cliente,
                    valorTotal
                });
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        [HttpGet]
        public async Task<IActionResult> ListarCompras()
        {
            await using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();

            var sql = @"
        SELECT
            c.id,
            c.cliente,
            c.data_compra,
            c.valor_total,
            p.id AS produto_id,
            p.nome AS produto_nome,
            ic.quantidade,
            ic.preco_unitario
        FROM compras c
        INNER JOIN itens_compra ic ON c.id = ic.compra_id
        INNER JOIN produtos p ON ic.produto_id = p.id
        ORDER BY c.id DESC";

            await using var command = new NpgsqlCommand(sql, connection);
            await using var reader = await command.ExecuteReaderAsync();

            var compras = new Dictionary<int, dynamic>();

            while (await reader.ReadAsync())
            {
                int compraId = reader.GetInt32(0);

                if (!compras.ContainsKey(compraId))
                {
                    compras[compraId] = new
                    {
                        id = compraId,
                        cliente = reader.GetString(1),
                        dataCompra = reader.GetDateTime(2),
                        valorTotal = reader.GetDecimal(3),
                        itens = new List<object>()
                    };
                }

                var compra = compras[compraId];

                compra.itens.Add(new
                {
                    produtoId = reader.GetInt32(4),
                    nomeProduto = reader.GetString(5),
                    quantidade = reader.GetInt32(6),
                    precoUnitario = reader.GetDecimal(7)
                });
            }

            return Ok(compras.Values);
        }

    }
}
