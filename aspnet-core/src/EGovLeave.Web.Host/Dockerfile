FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src
COPY ["src/EGovLeave.Web.Host/EGovLeave.Web.Host.csproj", "src/EGovLeave.Web.Host/"]
COPY ["src/EGovLeave.Web.Core/EGovLeave.Web.Core.csproj", "src/EGovLeave.Web.Core/"]
COPY ["src/EGovLeave.Application/EGovLeave.Application.csproj", "src/EGovLeave.Application/"]
COPY ["src/EGovLeave.Core/EGovLeave.Core.csproj", "src/EGovLeave.Core/"]
COPY ["src/EGovLeave.EntityFrameworkCore/EGovLeave.EntityFrameworkCore.csproj", "src/EGovLeave.EntityFrameworkCore/"]
WORKDIR "/src/src/EGovLeave.Web.Host"
RUN dotnet restore 

WORKDIR /src
COPY ["src/EGovLeave.Web.Host", "src/EGovLeave.Web.Host"]
COPY ["src/EGovLeave.Web.Core", "src/EGovLeave.Web.Core"]
COPY ["src/EGovLeave.Application", "src/EGovLeave.Application"]
COPY ["src/EGovLeave.Core", "src/EGovLeave.Core"]
COPY ["src/EGovLeave.EntityFrameworkCore", "src/EGovLeave.EntityFrameworkCore"]
WORKDIR "/src/src/EGovLeave.Web.Host"
RUN dotnet publish -c Release -o /publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0
EXPOSE 80
WORKDIR /app
COPY --from=build /publish .
ENTRYPOINT ["dotnet", "EGovLeave.Web.Host.dll"]
