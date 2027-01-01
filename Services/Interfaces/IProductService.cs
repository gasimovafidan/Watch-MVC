using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface IProductService
    {
        Task<List<Product>> GetAllAsync();
    }
}
