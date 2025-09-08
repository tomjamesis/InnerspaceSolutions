using Models;
using Microsoft.AspNetCore.Mvc;
using Services.Interfaces;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly IEmailService _emailService;
    private readonly ILogger<ContactController> _logger;

    public ContactController(IEmailService emailService, ILogger<ContactController> logger)
    {
        _emailService = emailService;
        _logger = logger;
    }

    [HttpPost]
    public async Task<IActionResult> SubmitForm([FromBody] ContactForm form)
    {
        try
        {
            await _emailService.SendContactFormEmailAsync(form);
            return Ok(new { message = "Form submitted successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error processing contact form");
            return StatusCode(500, new { message = "An error occurred while processing your request" });
        }
    }
}
