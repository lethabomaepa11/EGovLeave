using Abp.AspNetCore.Mvc.Controllers;
using Abp.IdentityFramework;
using Microsoft.AspNetCore.Identity;

namespace EGovLeave.Controllers
{
    public abstract class EGovLeaveControllerBase : AbpController
    {
        protected EGovLeaveControllerBase()
        {
            LocalizationSourceName = EGovLeaveConsts.LocalizationSourceName;
        }

        protected void CheckErrors(IdentityResult identityResult)
        {
            identityResult.CheckErrors(LocalizationManager);
        }
    }
}
