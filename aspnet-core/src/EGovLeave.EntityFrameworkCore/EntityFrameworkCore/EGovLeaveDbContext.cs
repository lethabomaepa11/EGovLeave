using Abp.Zero.EntityFrameworkCore;
using EGovLeave.Authorization.Roles;
using EGovLeave.Authorization.Users;
using EGovLeave.Departments;
using EGovLeave.Employees;
using EGovLeave.Leave;
using EGovLeave.MultiTenancy;
using Microsoft.EntityFrameworkCore;

namespace EGovLeave.EntityFrameworkCore;

public class EGovLeaveDbContext : AbpZeroDbContext<Tenant, Role, User, EGovLeaveDbContext>
{
    /* Define a DbSet for each entity of the application */

    public EGovLeaveDbContext(DbContextOptions<EGovLeaveDbContext> options)
        : base(options)
    {
    }

    public DbSet<Department> Departments { get; set; }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<LeaveRequest> LeaveRequests { get; set; }

}
