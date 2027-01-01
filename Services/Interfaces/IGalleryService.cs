using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface IGalleryService
    {
        Task<List<Gallery>> GetAllAsync();
    }
}
