using System.ComponentModel.DataAnnotations;

namespace EGovLeave.Users.Dto;

public class ChangeUserLanguageDto
{
    [Required]
    public string LanguageName { get; set; }
}