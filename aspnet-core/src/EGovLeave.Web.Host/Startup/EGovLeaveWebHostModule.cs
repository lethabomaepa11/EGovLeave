using Abp.Modules;
using Abp.Reflection.Extensions;
using EGovLeave.Configuration;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;

namespace EGovLeave.Web.Host.Startup
{
    [DependsOn(
       typeof(EGovLeaveWebCoreModule))]
    public class EGovLeaveWebHostModule : AbpModule
    {
        private readonly IWebHostEnvironment _env;
        private readonly IConfigurationRoot _appConfiguration;

        public EGovLeaveWebHostModule(IWebHostEnvironment env)
        {
            _env = env;
            _appConfiguration = env.GetAppConfiguration();
        }

        public override void Initialize()
        {
            IocManager.RegisterAssemblyByConvention(typeof(EGovLeaveWebHostModule).GetAssembly());
        }
    }
}
