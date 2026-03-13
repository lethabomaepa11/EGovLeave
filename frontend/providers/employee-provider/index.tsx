"use client";
import { useContext, useReducer } from "react";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { EmployeeReducer } from "./reducer";
import {
  INITIAL_STATE,
  EmployeeStateContext,
  EmployeeActionContext,
  IEmployeeItem,
  IEmployeeCreateInput,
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

const ENDPOINT = "/api/services/app/Employee";

export const EmployeeProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(EmployeeReducer, INITIAL_STATE);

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

  const create = async (data: IEmployeeCreateInput) => {
    dispatch(createPending());
    try {
      await instance.post(`${ENDPOINT}/Create`, data);
      dispatch(createSuccess({} as IEmployeeItem));
      await fetchAll();
    } catch {
      dispatch(createError());
    }
  };

  const update = async (data: IEmployeeItem) => {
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
    <EmployeeStateContext.Provider value={state}>
      <EmployeeActionContext.Provider value={{ fetchAll, fetchById, create, update, remove }}>
        {children}
      </EmployeeActionContext.Provider>
    </EmployeeStateContext.Provider>
  );
};

export const useEmployeeState = () => {
  const context = useContext(EmployeeStateContext);
  if (!context) throw new Error("useEmployeeState must be used within EmployeeProvider");
  return context;
};

export const useEmployeeAction = () => {
  const context = useContext(EmployeeActionContext);
  if (!context) throw new Error("useEmployeeAction must be used within EmployeeProvider");
  return context;
};
