namespace backend1;

public interface IInterf
{
    Task<string> CreateNotify();
    Task<Gobj> Make(string Title,string Describe);
}
