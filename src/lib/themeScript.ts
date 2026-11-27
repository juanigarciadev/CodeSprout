export const THEME_KEY = 'codesprout-theme'

/** Se ejecuta en el <head>, antes de pintar, para que no haya un destello del otro modo. */
export const themeScript = `try{var t=localStorage.getItem('${THEME_KEY}');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

/**
 * No se muestra la página hasta tener la tipografía (como mucho 1,2 s): así no se ve la de reemplazo ni
 * salta el texto cuando llega la definitiva. Sin JavaScript no se oculta nada.
 */
export const fontScript = `(function(){var h=document.documentElement;h.classList.add('fonts-wait');function show(){h.classList.remove('fonts-wait')}setTimeout(show,1200);document.addEventListener('DOMContentLoaded',function(){void document.body.offsetHeight;document.fonts.ready.then(show)})})()`
