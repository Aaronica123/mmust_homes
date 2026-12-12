using backend1;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace MyApp.Namespace
{
   
    [Route("api/touch")]
    [ApiController]
    
    public class GetController : ControllerBase
    {
        public readonly IInterf vint;
        public GetController(IInterf val)
        {
            vint=val;
        }

        [HttpGet("get")]
        public async Task <IActionResult> GetAlert()
        {
            var d=await vint.GetAlert();
        
            return Ok(d);
        }
        [HttpPost("create")]
        public async Task<IActionResult> Mk([FromBody] Gobj incoming)
        
        {
            var f=await vint.Make(incoming.Title,incoming.Describe,incoming.Category,incoming.House);
            return Ok(f);
        }
    }
}
