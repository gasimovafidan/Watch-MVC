using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface IBlogService
    {
        Task<List<Blog>> GetAllAsync();
    }
}
