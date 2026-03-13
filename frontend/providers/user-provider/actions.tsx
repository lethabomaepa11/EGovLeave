import { createAction } from "redux-actions";
import { IUserItem, IUserStateContext } from "./context";

export enum UserStateEnums {
  USER_FETCH_ALL_PENDING = "USER_FETCH_ALL_PENDING",
  USER_FETCH_ALL_SUCCESS = "USER_FETCH_ALL_SUCCESS",
  USER_FETCH_ALL_ERROR = "USER_FETCH_ALL_ERROR",
  USER_FETCH_ONE_PENDING = "USER_FETCH_ONE_PENDING",
  USER_FETCH_ONE_SUCCESS = "USER_FETCH_ONE_SUCCESS",
  USER_FETCH_ONE_ERROR = "USER_FETCH_ONE_ERROR",
}

export const fetchAllPending = createAction<Partial<IUserStateContext>>(
  UserStateEnums.USER_FETCH_ALL_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchAllSuccess = createAction<
  Partial<IUserStateContext>,
  { items: IUserItem[]; totalCount: number }
>(
  UserStateEnums.USER_FETCH_ALL_SUCCESS,
  ({ items, totalCount }) => ({
    isPending: false,
    isSuccess: true,
    isError: false,
    items,
    totalCount,
  })
);
export const fetchAllError = createAction<Partial<IUserStateContext>>(
  UserStateEnums.USER_FETCH_ALL_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);

export const fetchOnePending = createAction<Partial<IUserStateContext>>(
  UserStateEnums.USER_FETCH_ONE_PENDING,
  () => ({ isPending: true, isSuccess: false, isError: false })
);
export const fetchOneSuccess = createAction<Partial<IUserStateContext>, IUserItem>(
  UserStateEnums.USER_FETCH_ONE_SUCCESS,
  (selected) => ({ isPending: false, isSuccess: true, isError: false, selected })
);
export const fetchOneError = createAction<Partial<IUserStateContext>>(
  UserStateEnums.USER_FETCH_ONE_ERROR,
  () => ({ isPending: false, isSuccess: false, isError: true })
);
