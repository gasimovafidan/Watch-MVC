
using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface ICategoryService
    {
        Task<List<Category>> GetAllAsync();
    }
}
