using backend1;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace MyApp.Namespace
{
    [Route("api/fetch")]
    [ApiController]
    public class FetcController : ControllerBase
    {
        private readonly IFetchcount cl;
        public FetcController(IFetchcount client)
        {
            cl=client;
        }

        [HttpGet("fetchcount")]
        public async Task<IActionResult> Fetch()
        {
            string? authorization = Request.Headers["Authorization"].FirstOrDefault();
          
    if (string.IsNullOrEmpty(authorization))
        return Unauthorized("Missing Authorization header.");

    var d = await cl.FetchCo(authorization?["Bearer ".Length..].Trim()??"");
            return Ok(d);
        }
    }
}
