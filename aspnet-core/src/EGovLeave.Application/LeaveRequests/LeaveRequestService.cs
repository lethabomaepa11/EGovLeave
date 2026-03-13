using Abp.Application.Services;
using Abp.Domain.Repositories;
using EGovLeave.Employees.Dtos;
using EGovLeave.Leave;
using EGovLeave.LeaveRequests.Dtos;
using System;

namespace EGovLeave.Employees
{
    public class LeaveRequestAppService : CrudAppService<LeaveRequest, LeaveRequestDto, Guid, CreateLeaveRequestDto, UpdateLeaveRequestDto>
    {
        public LeaveRequestAppService(IRepository<LeaveRequest, Guid> repository) : base(repository) { }
    }
}