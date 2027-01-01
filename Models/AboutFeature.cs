namespace Watch_MVC.Models
{
    public class AboutFeature : BaseEntity
    {
        public string Title { get; set; }

        public int AboutId { get; set; }
        public About About { get; set; }
    }
}
