namespace Watch_MVC.Models
{
    public class Product:BaseEntity
    {
        public string ProductName { get; set; }
        public decimal Price { get; set; }
        public string Image {  get; set; }
        public Category Category { get; set; }
        public int CategoryId { get; set; }
    }
}
