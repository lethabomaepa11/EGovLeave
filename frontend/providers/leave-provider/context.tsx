"use client";
import { createContext } from "react";

export interface ILeaveEmployee {
  id: string;
  name: string;
  employeeNumber?: string;
  jobTitle?: string;
}

export interface ILeaveRequestItem {
  id: string;
  employeeId: string;
  employee?: ILeaveEmployee;
  startDate: string;
  endDate: string;
  reason: string;
  managerComment?: string | null;
  approvedByUserId?: string | null;
}

export interface ILeaveRequestCreateInput {
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface ILeaveRequestUpdateInput {
  id: string;
  managerComment?: string | null;
  approvedByUserId?: string | null;
}

export interface ILeaveStateContext {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  items: ILeaveRequestItem[];
  selected?: ILeaveRequestItem;
  totalCount: number;
}

export interface ILeaveActionContext {
  fetchAll: () => void;
  fetchById: (id: string) => void;
  create: (data: ILeaveRequestCreateInput) => void;
  update: (data: ILeaveRequestUpdateInput) => void;
  remove: (id: string) => void;
}

export const INITIAL_STATE: ILeaveStateContext = {
  isPending: false,
  isSuccess: false,
  isError: false,
  items: [],
  totalCount: 0,
};

export const LeaveStateContext = createContext<ILeaveStateContext>(INITIAL_STATE);
export const LeaveActionContext = createContext<ILeaveActionContext>({
  fetchAll: () => {},
  fetchById: () => {},
  create: () => {},
  update: () => {},
  remove: () => {},
});
