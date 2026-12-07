namespace backend1;

public class Gobj
{
    public string Title{get; set;}=string.Empty;
    public string Describe{get;set;}=string.Empty;

    public string Category{get;set;}=string.Empty;
    public DateTime Created{get;set;}=DateTime.Now.ToLocalTime();

}
