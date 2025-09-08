using Models;

namespace Services.Interfaces;

public interface IEmailService
{
    Task SendContactFormEmailAsync(ContactForm form);
}
