export function navigateTo(page, routes) {
  if (routes[page]) {
    routes[page]();
    localStorage.setItem("currentPage", page);
  }
}