import { createAction } from "redux-actions";
import { IDepartmentItem, IDepartmentStateContext } from "./context";

export enum DepartmentStateEnums {
  DEPARTMENT_FETCH_ALL_PENDING = "DEPARTMENT_FETCH_ALL_PENDING",
  DEPARTMENT_FETCH_ALL_SUCCESS = "DEPARTMENT_FETCH_ALL_SUCCESS",
  DEPARTMENT_FETCH_ALL_ERROR = "DEPARTMENT_FETCH_ALL_ERROR",
  DEPARTMENT_FETCH_ONE_PENDING = "DEPARTMENT_FETCH_ONE_PENDING",
  DEPARTMENT_FETCH_ONE_SUCCESS = "DEPARTMENT_FETCH_ONE_SUCCESS",
  DEPARTMENT_FETCH_ONE_ERROR = "DEPARTMENT_FETCH_ONE_ERROR",
  DEPARTMENT_CREATE_PENDING = "DEPARTMENT_CREATE_PENDING",
  DEPARTMENT_CREATE_SUCCESS = "DEPARTMENT_CREATE_SUCCESS",
  DEPARTMENT_CREATE_ERROR = "DEPARTMENT_CREATE_ERROR",
  DEPARTMENT_UPDATE_PENDING = "DEPARTMENT_UPDATE_PENDING",
  DEPARTMENT_UPDATE_SUCCESS = "DEPARTMENT_UPDATE_SUCCESS",
  DEPARTMENT_UPDATE_ERROR = "DEPARTMENT_UPDATE_ERROR",
  DEPARTMENT_DELETE_PENDING = "DEPARTMENT_DELETE_PENDING",
  DEPARTMENT_DELETE_SUCCESS = "DEPARTMENT_DELETE_SUCCESS",
  DEPARTMENT_DELETE_ERROR = "DEPARTMENT_DELETE_ERROR",
}

export const fetchAllPending = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ALL_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchAllSuccess = createAction<
  Partial<IDepartmentStateContext>,
  { items: IDepartmentItem[]; totalCount: number }
>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ALL_SUCCESS,
  ({ items, totalCount }) => ({
    isPending: false,
    isSuccess: true,
    isError: false,
    items,
    totalCount,
  })
);
export const fetchAllError = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ALL_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const fetchOnePending = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ONE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchOneSuccess = createAction<Partial<IDepartmentStateContext>, IDepartmentItem>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ONE_SUCCESS,
  (selected) => ({ isPending: false, isSuccess: true, isError: false, selected })
);
export const fetchOneError = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_FETCH_ONE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const createPending = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_CREATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const createSuccess = createAction<Partial<IDepartmentStateContext>, IDepartmentItem>(
  DepartmentStateEnums.DEPARTMENT_CREATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const createError = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_CREATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const updatePending = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_UPDATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const updateSuccess = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_UPDATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const updateError = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_UPDATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const deletePending = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_DELETE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const deleteSuccess = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_DELETE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const deleteError = createAction<Partial<IDepartmentStateContext>>(
  DepartmentStateEnums.DEPARTMENT_DELETE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);
