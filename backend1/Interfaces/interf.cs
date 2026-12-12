namespace backend1;

public interface IInterf
{
    Task<string> GetAlert();
    Task<Gobj> Make(string Title,string Describe,string Category,string House);
}
