import { createAction } from "redux-actions";
import { IEmployeeItem, IEmployeeStateContext } from "./context";

export enum EmployeeStateEnums {
  EMPLOYEE_FETCH_ALL_PENDING = "EMPLOYEE_FETCH_ALL_PENDING",
  EMPLOYEE_FETCH_ALL_SUCCESS = "EMPLOYEE_FETCH_ALL_SUCCESS",
  EMPLOYEE_FETCH_ALL_ERROR = "EMPLOYEE_FETCH_ALL_ERROR",
  EMPLOYEE_FETCH_ONE_PENDING = "EMPLOYEE_FETCH_ONE_PENDING",
  EMPLOYEE_FETCH_ONE_SUCCESS = "EMPLOYEE_FETCH_ONE_SUCCESS",
  EMPLOYEE_FETCH_ONE_ERROR = "EMPLOYEE_FETCH_ONE_ERROR",
  EMPLOYEE_CREATE_PENDING = "EMPLOYEE_CREATE_PENDING",
  EMPLOYEE_CREATE_SUCCESS = "EMPLOYEE_CREATE_SUCCESS",
  EMPLOYEE_CREATE_ERROR = "EMPLOYEE_CREATE_ERROR",
  EMPLOYEE_UPDATE_PENDING = "EMPLOYEE_UPDATE_PENDING",
  EMPLOYEE_UPDATE_SUCCESS = "EMPLOYEE_UPDATE_SUCCESS",
  EMPLOYEE_UPDATE_ERROR = "EMPLOYEE_UPDATE_ERROR",
  EMPLOYEE_DELETE_PENDING = "EMPLOYEE_DELETE_PENDING",
  EMPLOYEE_DELETE_SUCCESS = "EMPLOYEE_DELETE_SUCCESS",
  EMPLOYEE_DELETE_ERROR = "EMPLOYEE_DELETE_ERROR",
}

export const fetchAllPending = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ALL_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchAllSuccess = createAction<
  Partial<IEmployeeStateContext>,
  { items: IEmployeeItem[]; totalCount: number }
>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ALL_SUCCESS,
  ({ items, totalCount }) => ({
    isPending: false,
    isSuccess: true,
    isError: false,
    items,
    totalCount,
  })
);
export const fetchAllError = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ALL_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const fetchOnePending = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ONE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchOneSuccess = createAction<Partial<IEmployeeStateContext>, IEmployeeItem>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ONE_SUCCESS,
  (selected) => ({ isPending: false, isSuccess: true, isError: false, selected })
);
export const fetchOneError = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_FETCH_ONE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const createPending = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_CREATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const createSuccess = createAction<Partial<IEmployeeStateContext>, IEmployeeItem>(
  EmployeeStateEnums.EMPLOYEE_CREATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const createError = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_CREATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const updatePending = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_UPDATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const updateSuccess = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_UPDATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const updateError = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_UPDATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const deletePending = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_DELETE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const deleteSuccess = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_DELETE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const deleteError = createAction<Partial<IEmployeeStateContext>>(
  EmployeeStateEnums.EMPLOYEE_DELETE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);
