using Abp.AutoMapper;
using Abp.Modules;
using Abp.Reflection.Extensions;
using EGovLeave.Authorization;

namespace EGovLeave;

[DependsOn(
    typeof(EGovLeaveCoreModule),
    typeof(AbpAutoMapperModule))]
public class EGovLeaveApplicationModule : AbpModule
{
    public override void PreInitialize()
    {
        Configuration.Authorization.Providers.Add<EGovLeaveAuthorizationProvider>();
    }

    public override void Initialize()
    {
        var thisAssembly = typeof(EGovLeaveApplicationModule).GetAssembly();

        IocManager.RegisterAssemblyByConvention(thisAssembly);

        Configuration.Modules.AbpAutoMapper().Configurators.Add(
            // Scan the assembly for classes which inherit from AutoMapper.Profile
            cfg => cfg.AddMaps(thisAssembly)
        );
    }
}
