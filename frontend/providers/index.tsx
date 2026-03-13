"use client";
import { AuthProvider } from "./auth-provider";
import { DepartmentProvider } from "./department-provider";
import { EmployeeProvider } from "./employee-provider";
import { LeaveProvider } from "./leave-provider";
import { UserProvider } from "./user-provider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    <DepartmentProvider>
      <UserProvider>
        <EmployeeProvider>
          <LeaveProvider>{children}</LeaveProvider>
        </EmployeeProvider>
      </UserProvider>
    </DepartmentProvider>
  </AuthProvider>
);
