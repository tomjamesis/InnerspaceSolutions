using Models;
using Microsoft.Extensions.Logging;
using Services.Interfaces;

namespace Services;

public class EmailService : IEmailService
{
    private readonly ILogger<EmailService> _logger;

    public EmailService(ILogger<EmailService> logger)
    {
        _logger = logger;
    }

    public async Task SendContactFormEmailAsync(ContactForm form)
    {
        // TODO: Implement actual email sending logic
        _logger.LogInformation("Contact form received from {Name}", form.Name);
        await Task.CompletedTask;
    }
}
