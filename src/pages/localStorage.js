export function saveUser(userData){
    localStorage.setItem("user",JSON.stringify(userData))
}
export function getUser(){
    const user = localStorage.getItem("user")
    return user?JSON.parse(user):null
}
export function setLogin() {
  localStorage.setItem("isLoggedIn", "true");
}
export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}
