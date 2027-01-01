using Microsoft.EntityFrameworkCore;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Services
{
    public class TestimonialService:ITestimonialService
    {
        private readonly AppDbContext _context;
        public TestimonialService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Testimonial>> GetAllAsync()
        {
            return await _context.Testimonials.ToListAsync();
        }
    }
}
