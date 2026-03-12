using Abp.Application.Services;
using EGovLeave.Sessions.Dto;
using System.Threading.Tasks;

namespace EGovLeave.Sessions;

public interface ISessionAppService : IApplicationService
{
    Task<GetCurrentLoginInformationsOutput> GetCurrentLoginInformations();
}
