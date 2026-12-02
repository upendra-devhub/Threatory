export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "threatory-theme";

export const themeInit = `(function(){try{var s=localStorage.getItem('threatory-theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m);}m.content=t==='light'?'#ffffff':'#000000';}catch(e){}})();`;
