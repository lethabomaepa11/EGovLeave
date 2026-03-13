using Abp.Domain.Entities;
using Abp.Domain.Entities.Auditing;
using EGovLeave.Departments;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGovLeave.Employees
{
    public class Employee : FullAuditedAggregateRoot<Guid>
    {
        public Guid UserId { get; set; }
        public string EmployeeNumber { get; set; }
        public string Name { get; set; }
        public string JobTitle { get; set; }
        public Guid DepartmentId { get; set; }
        public Department Department { get; set; }
        public int AnnualLeaveBalance { get; set; }  // default 15
        public int SickLeaveBalance { get; set; }     // default 10

    }
}
