using MongoDB.Driver;
using MongoDB.Bson;
using DotNetEnv;
using backend1;
Env.Load();
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: "Front",
                      policy =>
                      {
                          policy.WithOrigins("http://localhost:5173")
                                .AllowAnyHeader()
                                .AllowAnyMethod()
                                .AllowCredentials();
                      });
});
// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddSingleton(_ =>
{
var client=new MongoClient();
try {
        
var url=Environment.GetEnvironmentVariable("URL")??"";
 client=new MongoClient(MongoClientSettings.FromConnectionString(url));
 
    var result = client.GetDatabase("admin").RunCommand<BsonDocument>(new BsonDocument("ping", 1));
    Console.WriteLine("Pinged your deployment. You successfully connected to MongoDB!");
    

} catch (Exception ex) {
    Console.WriteLine(ex);
    
}
return client;
});

builder.Services.AddSingleton(_ =>
{
    var config=new Supabase.SupabaseOptions
    {
        Schema="mmust_homes"
    };
    var supabase_url=Environment.GetEnvironmentVariable("supabase_url")??"";
    var supabase_key=Environment.GetEnvironmentVariable("supabase_key")??"";
    var client=new Supabase.Client(supabase_url,supabase_key,config);
     client.InitializeAsync().GetAwaiter().GetResult();
    return client;
});
builder.Services.AddScoped<IInterf,GetH>();
builder.Services.AddScoped<IFetchcount, Fetchcount>();
builder.Services.AddScoped<ICreateUser,CreateUser>();
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
app.UseRouting();
app.UseHttpsRedirection();

app.UseCors("Front");
app.UseAuthorization();

app.MapControllers();

app.Run();
