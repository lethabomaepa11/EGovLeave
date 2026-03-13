using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGovLeave.Departments.Dtos
{

    [AutoMap(typeof(Department))]
    public class DepartmentDto : EntityDto<Guid>
    {
        public string Name { get; set; }
        public string Code { get; set; }
    }
}
