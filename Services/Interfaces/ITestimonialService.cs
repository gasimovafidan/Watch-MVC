using Watch_MVC.Models;

namespace Watch_MVC.Services.Interfaces
{
    public interface ITestimonialService
    {
        public Task<List<Testimonial>> GetAllAsync();
    }
}
