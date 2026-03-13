"use client";
import { useContext, useReducer } from "react";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { DepartmentReducer } from "./reducer";
import {
  INITIAL_STATE,
  DepartmentStateContext,
  DepartmentActionContext,
  IDepartmentItem,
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

const ENDPOINT = "/api/services/app/Department";

export const DepartmentProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(DepartmentReducer, INITIAL_STATE);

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

  const create = async (data: Omit<IDepartmentItem, "id">) => {
    dispatch(createPending());
    try {
      await instance.post(`${ENDPOINT}/Create`, data);
      dispatch(createSuccess({} as IDepartmentItem));
      await fetchAll();
    } catch {
      dispatch(createError());
    }
  };

  const update = async (data: IDepartmentItem) => {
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
    <DepartmentStateContext.Provider value={state}>
      <DepartmentActionContext.Provider value={{ fetchAll, fetchById, create, update, remove }}>
        {children}
      </DepartmentActionContext.Provider>
    </DepartmentStateContext.Provider>
  );
};

export const useDepartmentState = () => {
  const context = useContext(DepartmentStateContext);
  if (!context) throw new Error("useDepartmentState must be used within DepartmentProvider");
  return context;
};

export const useDepartmentAction = () => {
  const context = useContext(DepartmentActionContext);
  if (!context) throw new Error("useDepartmentAction must be used within DepartmentProvider");
  return context;
};
