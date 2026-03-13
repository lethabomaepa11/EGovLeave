using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using System;


namespace EGovLeave.Employees.Dtos
{
    [AutoMap(typeof(Employee))]
    public class CreateEmployeeDto
    {
        public string EmployeeNumber { get; set; }
        public string Name { get; set; }
        public string JobTitle { get; set; }
        public Guid DepartmentId { get; set; }
    }
}
