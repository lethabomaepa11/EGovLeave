using Microsoft.EntityFrameworkCore;
using System.Data.Common;
using Npgsql.EntityFrameworkCore.PostgreSQL;

namespace EGovLeave.EntityFrameworkCore;

public static class EGovLeaveDbContextConfigurer
{
    public static void Configure(DbContextOptionsBuilder<EGovLeaveDbContext> builder, string connectionString)
    {
        builder.UseNpgsql(connectionString);
    }

    public static void Configure(DbContextOptionsBuilder<EGovLeaveDbContext> builder, DbConnection connection)
    {
        builder.UseNpgsql(connection);
    }
}
