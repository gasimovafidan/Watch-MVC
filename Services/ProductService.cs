using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class ProductService:IProductService
    {
        private readonly AppDbContext _context;
        public ProductService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Product>> GetAllAsync()
        {
            return await _context.Products.Include(p=>p.Category).ToListAsync();
        }
    }
}
