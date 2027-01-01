using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class AboutService:IAboutService
    {
        private readonly AppDbContext _context;
        public AboutService(AppDbContext context)
        {
            _context=context;
        }

        public async Task<About?> GetAllAsync()
        {
            return await _context.Abouts.Include(a => a.AboutFeatures).FirstOrDefaultAsync();
        }
    }
}
