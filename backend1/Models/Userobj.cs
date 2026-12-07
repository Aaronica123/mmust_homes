using Supabase.Postgrest.Attributes;
using Supabase.Postgrest.Models;

namespace backend1;


[Table("users")]
public class Userobj:BaseModel
{
    [PrimaryKey("id")] // Critical: specify the database primary key column name
    public int Id { get; set; }
    [Column("house_name")]
    public string House_name{get;set;}=string.Empty;
    [Column("user_email")]
    public string User_email{get;set;}=string.Empty;
    [Column("owner_id")]
    public int Owner_id{get;set;}=int.MinValue;
    [Column("state")]
    public bool State{get;set;}=false;
}
