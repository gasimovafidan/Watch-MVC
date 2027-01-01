using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class GalleryService:IGalleryService
    {
        private readonly AppDbContext _context;
        public GalleryService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Gallery>> GetAllAsync()
        {
            return await _context.Galleries.ToListAsync();
        }
    }
}
