using EGovLeave.Configuration.Dto;
using System.Threading.Tasks;

namespace EGovLeave.Configuration;

public interface IConfigurationAppService
{
    Task ChangeUiTheme(ChangeUiThemeInput input);
}
