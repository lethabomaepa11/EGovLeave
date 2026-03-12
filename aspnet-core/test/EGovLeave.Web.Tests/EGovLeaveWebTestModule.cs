using Abp.AspNetCore;
using Abp.AspNetCore.TestBase;
using Abp.Modules;
using Abp.Reflection.Extensions;
using EGovLeave.EntityFrameworkCore;
using EGovLeave.Web.Startup;
using Microsoft.AspNetCore.Mvc.ApplicationParts;

namespace EGovLeave.Web.Tests;

[DependsOn(
    typeof(EGovLeaveWebMvcModule),
    typeof(AbpAspNetCoreTestBaseModule)
)]
public class EGovLeaveWebTestModule : AbpModule
{
    public EGovLeaveWebTestModule(EGovLeaveEntityFrameworkModule abpProjectNameEntityFrameworkModule)
    {
        abpProjectNameEntityFrameworkModule.SkipDbContextRegistration = true;
    }

    public override void PreInitialize()
    {
        Configuration.UnitOfWork.IsTransactional = false; //EF Core InMemory DB does not support transactions.
    }

    public override void Initialize()
    {
        IocManager.RegisterAssemblyByConvention(typeof(EGovLeaveWebTestModule).GetAssembly());
    }

    public override void PostInitialize()
    {
        IocManager.Resolve<ApplicationPartManager>()
            .AddApplicationPartsIfNotAddedBefore(typeof(EGovLeaveWebMvcModule).Assembly);
    }
}