const EDITOR_ALLOWED_PERMISSIONS = ["create", "edit"];
const ADMIN_ALLOWED_PERMISSIONS = ["create", "edit", "delete"];
const USER_ALLOWED_PERMISSIONS = ["create", "edit", "delete"];

const Permission = (role, action) => {
  if (role === "editor") {
    return EDITOR_ALLOWED_PERMISSIONS.includes(action);
  }
  
  if (role === "admin") {
    return ADMIN_ALLOWED_PERMISSIONS.includes(action);
  }

  if (role === "user") {
    return USER_ALLOWED_PERMISSIONS.includes(action);
  }

  
  return false;
};

module.exports = Permission;
