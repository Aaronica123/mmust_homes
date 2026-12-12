using MongoDB.Driver;
using MongoDB.Bson;
using MongoDB.Bson.Serialization;
using System.ComponentModel;
namespace backend1;

public class GetH:IInterf
{
    private readonly MongoClient client;
    public GetH(MongoClient cl)
    {
        client=cl;
    }
    public async Task<string> GetAlert()
    {
         var db=client.GetDatabase("mmust_homes").GetCollection<Gobj>("notifications");
         var filter = Builders<Gobj>.Filter.Eq(x=>x.Category,"Alert");
         var prj=Builders<Gobj>.Projection.Exclude("_id");
         var data=db.Find(filter).Project<BsonDocument>(prj).ToList();
        var p= BsonSerializer.Deserialize<Gobj>(data[0]);
        Console.WriteLine(p);
         Console.WriteLine(p?.Created.ToLocalTime());
        
         return data.ToJson();


    }
    public async Task<Gobj> Make( string Title,string Describe,string Category,string House)
    {
        var d=client.GetDatabase("mmust_homes").GetCollection<Gobj>("notifications");
        var doc=new Gobj
        {
           Title=Title,
           Describe=Describe,
           Category=Category,
           Created=DateTime.Now.ToLocalTime(),
           House=House
        };
        d.InsertOne(doc);
        return doc;
    }
}

