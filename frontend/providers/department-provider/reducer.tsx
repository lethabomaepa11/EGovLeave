import { handleActions } from "redux-actions";
import { INITIAL_STATE, IDepartmentStateContext } from "./context";
import { DepartmentStateEnums } from "./actions";

export const DepartmentReducer = handleActions<
  IDepartmentStateContext,
  Partial<IDepartmentStateContext>
>(
  {
    [DepartmentStateEnums.DEPARTMENT_FETCH_ALL_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_FETCH_ALL_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_FETCH_ALL_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_FETCH_ONE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_FETCH_ONE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_FETCH_ONE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_CREATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_CREATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_CREATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_UPDATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_UPDATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_UPDATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_DELETE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_DELETE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [DepartmentStateEnums.DEPARTMENT_DELETE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
  },
  INITIAL_STATE
);
