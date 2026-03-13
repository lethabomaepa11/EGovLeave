using Abp.Domain.Entities;
using Abp.Domain.Entities.Auditing;
using EGovLeave.Employees;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGovLeave.Leave
{
    public class LeaveRequest : FullAuditedAggregateRoot<Guid>
    {
        public Guid EmployeeId { get; set; }
        public Employee Employee { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Reason { get; set; }
        public string? ManagerComment { get; set; }
        public Guid? ApprovedByUserId { get; set; }

    }
}
