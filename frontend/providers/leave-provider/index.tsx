"use client";
import { useContext, useReducer } from "react";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { LeaveReducer } from "./reducer";
import {
  INITIAL_STATE,
  LeaveStateContext,
  LeaveActionContext,
  ILeaveRequestItem,
  ILeaveRequestCreateInput,
  ILeaveRequestUpdateInput,
} from "./context";
import {
  fetchAllPending,
  fetchAllSuccess,
  fetchAllError,
  fetchOnePending,
  fetchOneSuccess,
  fetchOneError,
  createPending,
  createSuccess,
  createError,
  updatePending,
  updateSuccess,
  updateError,
  deletePending,
  deleteSuccess,
  deleteError,
} from "./actions";

const ENDPOINT = "/api/services/app/LeaveRequest";

export const LeaveProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(LeaveReducer, INITIAL_STATE);

  const fetchAll = async () => {
    dispatch(fetchAllPending());
    try {
      const res = await instance.get(`${ENDPOINT}/GetAll`);
      const { items, totalCount } = res.data.result;
      dispatch(fetchAllSuccess({ items, totalCount }));
    } catch {
      dispatch(fetchAllError());
    }
  };

  const fetchById = async (id: string) => {
    dispatch(fetchOnePending());
    try {
      const res = await instance.get(`${ENDPOINT}/Get`, { params: { id } });
      dispatch(fetchOneSuccess(res.data.result));
    } catch {
      dispatch(fetchOneError());
    }
  };

  const create = async (data: ILeaveRequestCreateInput) => {
    dispatch(createPending());
    try {
      await instance.post(`${ENDPOINT}/Create`, data);
      dispatch(createSuccess({} as ILeaveRequestItem));
      await fetchAll();
    } catch {
      dispatch(createError());
    }
  };

  const update = async (data: ILeaveRequestUpdateInput) => {
    dispatch(updatePending());
    try {
      await instance.put(`${ENDPOINT}/Update`, data);
      dispatch(updateSuccess());
      await fetchAll();
    } catch {
      dispatch(updateError());
    }
  };

  const remove = async (id: string) => {
    dispatch(deletePending());
    try {
      await instance.delete(`${ENDPOINT}/Delete`, { params: { id } });
      dispatch(deleteSuccess());
      await fetchAll();
    } catch {
      dispatch(deleteError());
    }
  };

  return (
    <LeaveStateContext.Provider value={state}>
      <LeaveActionContext.Provider value={{ fetchAll, fetchById, create, update, remove }}>
        {children}
      </LeaveActionContext.Provider>
    </LeaveStateContext.Provider>
  );
};

export const useLeaveState = () => {
  const context = useContext(LeaveStateContext);
  if (!context) throw new Error("useLeaveState must be used within LeaveProvider");
  return context;
};

export const useLeaveAction = () => {
  const context = useContext(LeaveActionContext);
  if (!context) throw new Error("useLeaveAction must be used within LeaveProvider");
  return context;
};
