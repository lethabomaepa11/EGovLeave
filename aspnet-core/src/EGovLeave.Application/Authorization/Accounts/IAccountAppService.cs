using Abp.Application.Services;
using EGovLeave.Authorization.Accounts.Dto;
using System.Threading.Tasks;

namespace EGovLeave.Authorization.Accounts;

public interface IAccountAppService : IApplicationService
{
    Task<IsTenantAvailableOutput> IsTenantAvailable(IsTenantAvailableInput input);

    Task<RegisterOutput> Register(RegisterInput input);
}
