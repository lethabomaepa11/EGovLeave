using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using EGovLeave.Employees;
using EGovLeave.Leave;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGovLeave.LeaveRequests.Dtos
{
    [AutoMap(typeof(LeaveRequest))]
    public class UpdateLeaveRequestDto : EntityDto<Guid>
    {
        public string? ManagerComment { get; set; }
        public Guid? ApprovedByUserId { get; set; }
    }
}
