"use client";
import { createContext } from "react";

export interface IEmployeeDepartment {
  id: string;
  name: string;
  code?: string;
}

export interface IEmployeeItem {
  id: string;
  userId: string;
  employeeNumber: string;
  name: string;
  jobTitle: string;
  departmentId: string;
  department?: IEmployeeDepartment;
  annualLeaveBalance: number;
  sickLeaveBalance: number;
}

export interface IEmployeeCreateInput {
  userId: string;
  employeeNumber: string;
  name: string;
  jobTitle: string;
  departmentId: string;
}

export interface IEmployeeStateContext {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  items: IEmployeeItem[];
  selected?: IEmployeeItem;
  totalCount: number;
}

export interface IEmployeeActionContext {
  fetchAll: () => void;
  fetchById: (id: string) => void;
  create: (data: IEmployeeCreateInput) => void;
  update: (data: IEmployeeItem) => void;
  remove: (id: string) => void;
}

export const INITIAL_STATE: IEmployeeStateContext = {
  isPending: false,
  isSuccess: false,
  isError: false,
  items: [],
  totalCount: 0,
};

export const EmployeeStateContext = createContext<IEmployeeStateContext>(INITIAL_STATE);
export const EmployeeActionContext = createContext<IEmployeeActionContext>({
  fetchAll: () => {},
  fetchById: () => {},
  create: () => {},
  update: () => {},
  remove: () => {},
});
