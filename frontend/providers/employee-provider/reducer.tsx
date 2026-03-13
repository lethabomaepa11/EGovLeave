import { handleActions } from "redux-actions";
import { INITIAL_STATE, IEmployeeStateContext } from "./context";
import { EmployeeStateEnums } from "./actions";

export const EmployeeReducer = handleActions<
  IEmployeeStateContext,
  Partial<IEmployeeStateContext>
>(
  {
    [EmployeeStateEnums.EMPLOYEE_FETCH_ALL_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_FETCH_ALL_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_FETCH_ALL_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_FETCH_ONE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_FETCH_ONE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_FETCH_ONE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_CREATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_CREATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_CREATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_UPDATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_UPDATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_UPDATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_DELETE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_DELETE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [EmployeeStateEnums.EMPLOYEE_DELETE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
  },
  INITIAL_STATE
);
