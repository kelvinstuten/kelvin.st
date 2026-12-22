export const SIDEBAR_KEY = 'sidebar'

// Runs before the first paint, so a collapsed sidebar does not flash open on every page load
export const sidebarScript = `try{if(localStorage.getItem('${SIDEBAR_KEY}')==='mini')document.documentElement.dataset.sidebar='mini'}catch{}`
