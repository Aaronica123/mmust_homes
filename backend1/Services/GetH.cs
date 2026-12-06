using MongoDB.Driver;
using MongoDB.Bson;
using MongoDB.Bson.Serialization;
namespace backend1;

public class GetH:IInterf
{
    private readonly MongoClient client;
    public GetH(MongoClient cl)
    {
        client=cl;
    }
    public async Task<string> CreateNotify()
    {
         var db=client.GetDatabase("mmust_homes").GetCollection<BsonDocument>("notifications");
         var filter = Builders<BsonDocument>.Filter.Empty;
         var prj=Builders<BsonDocument>.Projection.Exclude("_id");
         var data=db.Find(filter).Project<BsonDocument>(prj).ToList();
        var p= BsonSerializer.Deserialize<Gobj>(data[0]);
        Console.WriteLine(p);
         Console.WriteLine(p?.Created.ToLocalTime());
        
         return data.ToJson();


    }
    public async Task<Gobj> Make( string Title,string Describe)
    {
        var d=client.GetDatabase("mmust_homes").GetCollection<Gobj>("notifications");
        var doc=new Gobj
        {
           Title=Title,
           Describe=Describe,
           Created=DateTime.Now.ToLocalTime()
        };
        d.InsertOne(doc);
        return doc;
    }
}

