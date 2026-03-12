using Abp.Events.Bus;
using Abp.Modules;
using Abp.Reflection.Extensions;
using EGovLeave.Configuration;
using EGovLeave.EntityFrameworkCore;
using EGovLeave.Migrator.DependencyInjection;
using Castle.MicroKernel.Registration;
using Microsoft.Extensions.Configuration;

namespace EGovLeave.Migrator;

[DependsOn(typeof(EGovLeaveEntityFrameworkModule))]
public class EGovLeaveMigratorModule : AbpModule
{
    private readonly IConfigurationRoot _appConfiguration;

    public EGovLeaveMigratorModule(EGovLeaveEntityFrameworkModule abpProjectNameEntityFrameworkModule)
    {
        abpProjectNameEntityFrameworkModule.SkipDbSeed = true;

        _appConfiguration = AppConfigurations.Get(
            typeof(EGovLeaveMigratorModule).GetAssembly().GetDirectoryPathOrNull()
        );
    }

    public override void PreInitialize()
    {
        Configuration.DefaultNameOrConnectionString = _appConfiguration.GetConnectionString(
            EGovLeaveConsts.ConnectionStringName
        );

        Configuration.BackgroundJobs.IsJobExecutionEnabled = false;
        Configuration.ReplaceService(
            typeof(IEventBus),
            () => IocManager.IocContainer.Register(
                Component.For<IEventBus>().Instance(NullEventBus.Instance)
            )
        );
    }

    public override void Initialize()
    {
        IocManager.RegisterAssemblyByConvention(typeof(EGovLeaveMigratorModule).GetAssembly());
        ServiceCollectionRegistrar.Register(IocManager);
    }
}
