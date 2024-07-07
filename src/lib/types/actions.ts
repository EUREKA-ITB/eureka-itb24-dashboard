export interface ActionReturn<T> {
  result: ActionResult<T>;
}

export interface ActionResult<T> {
  success: boolean;
  data: T;
}
