namespace backend1;

public interface ICreateUser
{
    Task<Userobj> CreateUsers(string FirstName,string Email);
}
