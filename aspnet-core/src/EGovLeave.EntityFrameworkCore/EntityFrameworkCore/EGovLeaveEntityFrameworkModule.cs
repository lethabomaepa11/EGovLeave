using Abp.EntityFrameworkCore.Configuration;
using Abp.Modules;
using Abp.Reflection.Extensions;
using Abp.Zero.EntityFrameworkCore;
using EGovLeave.EntityFrameworkCore.Seed;
using System;

namespace EGovLeave.EntityFrameworkCore;

[DependsOn(
    typeof(EGovLeaveCoreModule),
    typeof(AbpZeroCoreEntityFrameworkCoreModule))]
public class EGovLeaveEntityFrameworkModule : AbpModule
{
    /* Used it tests to skip dbcontext registration, in order to use in-memory database of EF Core */
    public bool SkipDbContextRegistration { get; set; }

    public bool SkipDbSeed { get; set; }
    
    public override void PreInitialize()
    {
        // Add this line at the very top of your module's PreInitialize or Initialize method
        AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
        if (!SkipDbContextRegistration)
        {
            Configuration.Modules.AbpEfCore().AddDbContext<EGovLeaveDbContext>(options =>
            {
                if (options.ExistingConnection != null)
                {
                    EGovLeaveDbContextConfigurer.Configure(options.DbContextOptions, options.ExistingConnection);
                }
                else
                {
                    EGovLeaveDbContextConfigurer.Configure(options.DbContextOptions, options.ConnectionString);
                }
            });
        }
    }

    public override void Initialize()
    {
        IocManager.RegisterAssemblyByConvention(typeof(EGovLeaveEntityFrameworkModule).GetAssembly());
    }

    public override void PostInitialize()
    {
        if (!SkipDbSeed)
        {
            SeedHelper.SeedHostDb(IocManager);
        }
    }
}
