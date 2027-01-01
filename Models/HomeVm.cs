namespace Watch_MVC.Models
{
    public class HomeVm
    {
        public List<Category> Categories { get; set; } = new();
        public List<Product> Products { get; set; } = new();
        public List<Expert> Experts { get; set; } = new();
        public List<Blog> Blogs { get; set; } = new();
        public About? Abouts { get; set; }
        public List<Testimonial> Testimonials { get; set; }
        public List<Gallery> Galleries { get; set; } = new();
    }
}
