"use client";
import { useContext, useReducer } from "react";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { AbpAuthHeader } from "@/utils/auth/AbpAuthHeader";
import { UserReducer } from "./reducer";
import {
  INITIAL_STATE,
  UserStateContext,
  UserActionContext,
  IUserItem,
} from "./context";
import {
  fetchAllPending,
  fetchAllSuccess,
  fetchAllError,
  fetchOnePending,
  fetchOneSuccess,
  fetchOneError,
} from "./actions";

const ENDPOINT = "/api/services/app/User";

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(UserReducer, INITIAL_STATE);

  const fetchAll = async () => {
    dispatch(fetchAllPending());
    try {
      const res = await instance.get(`${ENDPOINT}/GetAll`, AbpAuthHeader());
      const { items, totalCount } = res.data.result;
      dispatch(fetchAllSuccess({ items, totalCount }));
    } catch {
      dispatch(fetchAllError());
    }
  };

  const fetchById = async (id: number) => {
    dispatch(fetchOnePending());
    try {
      const res = await instance.get(`${ENDPOINT}/Get`, {
        params: { id },
        ...AbpAuthHeader(),
      });
      dispatch(fetchOneSuccess(res.data.result as IUserItem));
    } catch {
      dispatch(fetchOneError());
    }
  };

  return (
    <UserStateContext.Provider value={state}>
      <UserActionContext.Provider value={{ fetchAll, fetchById }}>
        {children}
      </UserActionContext.Provider>
    </UserStateContext.Provider>
  );
};

export const useUserState = () => {
  const context = useContext(UserStateContext);
  if (!context) throw new Error("useUserState must be used within UserProvider");
  return context;
};

export const useUserAction = () => {
  const context = useContext(UserActionContext);
  if (!context) throw new Error("useUserAction must be used within UserProvider");
  return context;
};
