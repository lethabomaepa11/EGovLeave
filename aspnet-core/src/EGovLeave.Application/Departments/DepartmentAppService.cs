using Abp.Application.Services;
using Abp.Application.Services.Dto;
using Abp.Domain.Repositories;
using EGovLeave.Departments.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGovLeave.Departments
{
    public class DepartmentAppService : CrudAppService<Department, DepartmentDto, Guid>
    {
        public DepartmentAppService(IRepository<Department, Guid> repository) : base(repository) { }
    }
}
