using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;
using Watch_MVC.DAL;
using Watch_MVC.Models;
using Watch_MVC.Services.Interfaces;

namespace Watch_MVC.Controllers
{
    public class HomeController : Controller
    {
        private readonly IProductService _productService;
        private readonly ICategoryService _categoryService;
        private readonly IBlogService _blogService;
        private readonly IExpertService _expertService;
        private readonly IAboutService _aboutService;
        private readonly ITestimonialService _testimonialService;
        private readonly IGalleryService _galleryService;
        public HomeController(IProductService productService,
        ICategoryService categoryService,
        IBlogService blogService,
        IExpertService expertService,
        IAboutService aboutService,
        ITestimonialService testimonialService,
        IGalleryService galleryService)
        {
            _productService = productService;
            _categoryService = categoryService;
            _blogService = blogService;
            _expertService = expertService;
            _aboutService = aboutService;
            _testimonialService = testimonialService;
            _galleryService = galleryService;
        }
        public async Task<IActionResult> Index()
        {
            HomeVm vm = new HomeVm
            {
                Products = await _productService.GetAllAsync(),
                Categories = await _categoryService.GetAllAsync(),
                Blogs = await _blogService.GetAllAsync(),
                Experts = await _expertService.GetAllAsync(),
                Abouts = await _aboutService.GetAllAsync(),
                Testimonials = await _testimonialService.GetAllAsync(),
                Galleries = await _galleryService.GetAllAsync()
            };
            return View(vm);
        }

       
    }
}
