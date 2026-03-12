using Abp.Authorization;
using EGovLeave.Authorization.Roles;
using EGovLeave.Authorization.Users;

namespace EGovLeave.Authorization;

public class PermissionChecker : PermissionChecker<Role, User>
{
    public PermissionChecker(UserManager userManager)
        : base(userManager)
    {
    }
}
