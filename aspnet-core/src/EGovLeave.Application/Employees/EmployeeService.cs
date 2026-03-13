using Abp.Application.Services;
using Abp.Domain.Repositories;
using EGovLeave.Employees.Dtos;
using System;

namespace EGovLeave.Employees
{
    public class EmployeeAppService : CrudAppService<Employee, EmployeeDto, Guid, CreateEmployeeDto>
    {
        public EmployeeAppService(IRepository<Employee, Guid> repository) : base(repository) { }
    }
}