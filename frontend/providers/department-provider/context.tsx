"use client";
import { createContext } from "react";

export interface IDepartmentItem {
  id: string;
  name: string;
  code: string;
}

export interface IDepartmentStateContext {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  items: IDepartmentItem[];
  selected?: IDepartmentItem;
  totalCount: number;
}

export interface IDepartmentActionContext {
  fetchAll: () => void;
  fetchById: (id: string) => void;
  create: (data: Omit<IDepartmentItem, "id">) => void;
  update: (data: IDepartmentItem) => void;
  remove: (id: string) => void;
}

export const INITIAL_STATE: IDepartmentStateContext = {
  isPending: false,
  isSuccess: false,
  isError: false,
  items: [],
  totalCount: 0,
};

export const DepartmentStateContext =
  createContext<IDepartmentStateContext>(INITIAL_STATE);
export const DepartmentActionContext = createContext<IDepartmentActionContext>({
  fetchAll: () => {},
  fetchById: () => {},
  create: () => {},
  update: () => {},
  remove: () => {},
});
