using Abp.Application.Services;
using EGovLeave.MultiTenancy.Dto;

namespace EGovLeave.MultiTenancy;

public interface ITenantAppService : IAsyncCrudAppService<TenantDto, int, PagedTenantResultRequestDto, CreateTenantDto, TenantDto>
{
}

