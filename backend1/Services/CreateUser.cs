using System.ComponentModel.DataAnnotations;
using MongoDB.Bson;
using Supabase;
using Supabase.Gotrue;
using Supabase.Gotrue.Common;

namespace backend1;

public class CreateUser:ICreateUser
{
    private readonly Supabase.Client client;
    public CreateUser(Supabase.Client cl)
    {
        client=cl;
    }

    public async Task<Userobj> CreateUsers(string house,string Email)
    {
        var user=new Userobj
        {
            House_name=house,
            User_email=Email.ToLower(),
            Owner_id=456327189,
            State=true
        };
        
        var da=client.From<Userobj>().Where(x=>x.User_email==user.User_email)
        .Set(x=>x.House_name,user.House_name)
        .Set(x=>x.Owner_id,user.Owner_id)
        .Set(x=>x.State,true)
        .Update();
        
        Console.WriteLine(da);
        return user;
    }


}
