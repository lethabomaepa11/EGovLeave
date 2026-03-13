import { handleActions } from "redux-actions";
import { INITIAL_STATE, ILeaveStateContext } from "./context";
import { LeaveStateEnums } from "./actions";

export const LeaveReducer = handleActions<
  ILeaveStateContext,
  Partial<ILeaveStateContext>
>(
  {
    [LeaveStateEnums.LEAVE_FETCH_ALL_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_FETCH_ALL_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_FETCH_ALL_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_FETCH_ONE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_FETCH_ONE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_FETCH_ONE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_CREATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_CREATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_CREATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_UPDATE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_UPDATE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_UPDATE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_DELETE_PENDING]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_DELETE_SUCCESS]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
    [LeaveStateEnums.LEAVE_DELETE_ERROR]: (state, { payload }) => ({
      ...state,
      ...payload,
    }),
  },
  INITIAL_STATE
);
