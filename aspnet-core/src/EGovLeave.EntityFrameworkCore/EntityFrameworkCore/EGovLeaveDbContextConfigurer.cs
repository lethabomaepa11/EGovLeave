using Microsoft.EntityFrameworkCore;
using System.Data.Common;

namespace EGovLeave.EntityFrameworkCore;

public static class EGovLeaveDbContextConfigurer
{
    public static void Configure(DbContextOptionsBuilder<EGovLeaveDbContext> builder, string connectionString)
    {
        builder.UseSqlServer(connectionString);
    }

    public static void Configure(DbContextOptionsBuilder<EGovLeaveDbContext> builder, DbConnection connection)
    {
        builder.UseSqlServer(connection);
    }
}
