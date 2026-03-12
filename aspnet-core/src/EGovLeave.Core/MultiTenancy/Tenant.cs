using Abp.MultiTenancy;
using EGovLeave.Authorization.Users;

namespace EGovLeave.MultiTenancy;

public class Tenant : AbpTenant<User>
{
    public Tenant()
    {
    }

    public Tenant(string tenancyName, string name)
        : base(tenancyName, name)
    {
    }
}
