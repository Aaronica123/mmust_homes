using backend1;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace MyApp.Namespace
{
    [Route("api/owner")]
    [ApiController]
    public class CreateUser : ControllerBase
    {
        private readonly ICreateUser user;
        public CreateUser(ICreateUser cr)
        {
            user=cr;
        }
        [HttpPost("createuser")]
        public async Task<IActionResult> CreateUsers([FromBody] Userobj body)
        {
            
            var da=await user.CreateUsers(body.House_name,body.User_email);
            return Ok(da);
        }
    }
}
