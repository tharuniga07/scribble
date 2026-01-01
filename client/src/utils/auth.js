export const setAuth = ({ token, role, user }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);          // "user" or "admin"
  localStorage.setItem("user", JSON.stringify(user || {}));
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
};

export const getToken = () => localStorage.getItem("token");
export const getRole = () => localStorage.getItem("role"); // "admin" / "user"
export const isLoggedIn = () => Boolean(getToken());
