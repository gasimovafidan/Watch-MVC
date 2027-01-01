using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class ExpertService:IExpertService
    {
        private readonly AppDbContext _context;
        public ExpertService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Expert>> GetAllAsync()
        {
            return await _context.Experts.ToListAsync();
        }
    }
}
