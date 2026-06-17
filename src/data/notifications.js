


export const getNotifications = () => {
  return JSON.parse(
    localStorage.getItem("notifications") || "[]"
  );
};

export const saveNotifications = (notifications) => {
  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
};