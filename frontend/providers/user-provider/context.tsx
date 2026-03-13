"use client";
import { createContext } from "react";

export interface IUserItem {
  id: number;
  userName: string;
  name: string;
  surname: string;
  emailAddress: string;
  isActive: boolean;
  fullName?: string;
}

export interface IUserStateContext {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  items: IUserItem[];
  selected?: IUserItem;
  totalCount: number;
}

export interface IUserActionContext {
  fetchAll: () => void;
  fetchById: (id: number) => void;
}

export const INITIAL_STATE: IUserStateContext = {
  isPending: false,
  isSuccess: false,
  isError: false,
  items: [],
  totalCount: 0,
};

export const UserStateContext = createContext<IUserStateContext>(INITIAL_STATE);
export const UserActionContext = createContext<IUserActionContext>({
  fetchAll: () => {},
  fetchById: () => {},
});
