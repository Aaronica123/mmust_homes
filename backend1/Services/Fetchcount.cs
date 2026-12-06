
using System.Globalization;
using MongoDB.Bson;
using MongoDB.Driver;
using Supabase.Gotrue;

namespace backend1;

public class Fetchcount:IFetchcount
{
    private readonly Supabase.Client supclient;
    private readonly MongoClient mongoClient;

    public Fetchcount(Supabase.Client cl,MongoClient cl1)
    {
        supclient=cl;
        mongoClient=cl1;
    }
    public async Task<long> FetchCo(string token)
    {
      
        var use=await supclient.Auth.GetUser(token);
        var b=use?.LastSignInAt?.ToUniversalTime();
        Console.WriteLine(b);
        var filter=Builders<Gobj>.Filter.Gt(x=>x.Created,b);
        var data=mongoClient.GetDatabase("mmust_homes").GetCollection<Gobj>("notifications").CountDocuments(filter);
        Console.WriteLine(data);
        return data;
        
    }
}
