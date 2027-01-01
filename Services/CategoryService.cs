using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly AppDbContext _context;
        public CategoryService(AppDbContext context)
        {
            _context = context;
        }
        public async Task<List<Category>> GetAllAsync()
        {
            return await _context.Categories.ToListAsync();
        }
    }
}
