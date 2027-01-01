using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface IAboutService
    {
        Task<About?> GetAllAsync();
    }
}
