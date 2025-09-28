export const error = (store) => (next) => (action) => {
  if (action.type !== "SHOW_ERROR") {
    return next(action);
  }

  console.log(action.payload.error);
  next(action);
};
