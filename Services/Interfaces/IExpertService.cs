using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface IExpertService
    {
        Task<List<Expert>> GetAllAsync();
    }
}
