 export const UserRolesEnum = {
  ADMIN : "admin" ,
  PROJECT_ADMIN :"project_admin",
  MEMBER : "member"
}


export const AvailableUserRoles= Object.values(UserRolesEnum)

export const TaskStateEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONO: "done"
}
export const AvailableTaskStates = Object.values(TaskStateEnum)