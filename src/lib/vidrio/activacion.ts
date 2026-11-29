export const ATRIBUTO_VIDRIO = "data-vidrio";

export const MARCA_VIDRIO_PENDIENTE = "__vidrioPendiente";

export const MARCA_VIDRIO_LISTO = "__vidrioListo";

const ESPERA_MAXIMA_MS = 8000;

export const SCRIPT_ACTIVACION = `(function(){try{if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=document.documentElement;window.${MARCA_VIDRIO_PENDIENTE}=true;r.setAttribute("${ATRIBUTO_VIDRIO}","");setTimeout(function(){if(!window.${MARCA_VIDRIO_LISTO}){window.${MARCA_VIDRIO_PENDIENTE}=false;r.removeAttribute("${ATRIBUTO_VIDRIO}")}},${ESPERA_MAXIMA_MS})}catch(e){}})()`;
