namespace RelogiosStoreAPI.Models
{
    public class Compra
    {
        public string Cliente { get; set; } = string.Empty;
        public List<ItemCompra> Itens { get; set; } = new List<ItemCompra>();
    }
}
