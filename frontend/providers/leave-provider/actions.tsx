import { createAction } from "redux-actions";
import { ILeaveRequestItem, ILeaveStateContext } from "./context";

export enum LeaveStateEnums {
  LEAVE_FETCH_ALL_PENDING = "LEAVE_FETCH_ALL_PENDING",
  LEAVE_FETCH_ALL_SUCCESS = "LEAVE_FETCH_ALL_SUCCESS",
  LEAVE_FETCH_ALL_ERROR = "LEAVE_FETCH_ALL_ERROR",
  LEAVE_FETCH_ONE_PENDING = "LEAVE_FETCH_ONE_PENDING",
  LEAVE_FETCH_ONE_SUCCESS = "LEAVE_FETCH_ONE_SUCCESS",
  LEAVE_FETCH_ONE_ERROR = "LEAVE_FETCH_ONE_ERROR",
  LEAVE_CREATE_PENDING = "LEAVE_CREATE_PENDING",
  LEAVE_CREATE_SUCCESS = "LEAVE_CREATE_SUCCESS",
  LEAVE_CREATE_ERROR = "LEAVE_CREATE_ERROR",
  LEAVE_UPDATE_PENDING = "LEAVE_UPDATE_PENDING",
  LEAVE_UPDATE_SUCCESS = "LEAVE_UPDATE_SUCCESS",
  LEAVE_UPDATE_ERROR = "LEAVE_UPDATE_ERROR",
  LEAVE_DELETE_PENDING = "LEAVE_DELETE_PENDING",
  LEAVE_DELETE_SUCCESS = "LEAVE_DELETE_SUCCESS",
  LEAVE_DELETE_ERROR = "LEAVE_DELETE_ERROR",
}

export const fetchAllPending = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_FETCH_ALL_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchAllSuccess = createAction<
  ILeaveStateContext,
  { items: ILeaveRequestItem[]; totalCount: number }
>(
  LeaveStateEnums.LEAVE_FETCH_ALL_SUCCESS,
  ({ items, totalCount }) => ({
    isPending: false,
    isSuccess: true,
    isError: false,
    items,
    totalCount,
  })
);
export const fetchAllError = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_FETCH_ALL_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const fetchOnePending = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_FETCH_ONE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchOneSuccess = createAction<ILeaveStateContext, ILeaveRequestItem>(
  LeaveStateEnums.LEAVE_FETCH_ONE_SUCCESS,
  (selected) => ({ isPending: false, isSuccess: true, isError: false, selected })
);
export const fetchOneError = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_FETCH_ONE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const createPending = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_CREATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const createSuccess = createAction<ILeaveStateContext, ILeaveRequestItem>(
  LeaveStateEnums.LEAVE_CREATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const createError = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_CREATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const updatePending = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_UPDATE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const updateSuccess = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_UPDATE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const updateError = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_UPDATE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const deletePending = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_DELETE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const deleteSuccess = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_DELETE_SUCCESS,
  () => ({ isPending: false, isSuccess: true, isError: false })
);
export const deleteError = createAction<ILeaveStateContext>(
  LeaveStateEnums.LEAVE_DELETE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);
