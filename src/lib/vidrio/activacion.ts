export const ATRIBUTO_VIDRIO = "data-vidrio";

export const MARCA_VIDRIO_PENDIENTE = "__vidrioPendiente";

export const MARCA_VIDRIO_LISTO = "__vidrioListo";

export const CLAVE_VIDRIO_VISTO = "vidrio-premium:visto";

export const PARAMETRO_REPETIR = "bienvenida";

const ESPERA_MAXIMA_MS = 8000;

export const SCRIPT_ACTIVACION = `(function(){try{if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{if(window.sessionStorage.getItem("${CLAVE_VIDRIO_VISTO}")==="1"&&new URLSearchParams(location.search).get("${PARAMETRO_REPETIR}")!=="1")return}catch(e){}var r=document.documentElement;window.${MARCA_VIDRIO_PENDIENTE}=true;r.setAttribute("${ATRIBUTO_VIDRIO}","");setTimeout(function(){if(!window.${MARCA_VIDRIO_LISTO}){window.${MARCA_VIDRIO_PENDIENTE}=false;r.removeAttribute("${ATRIBUTO_VIDRIO}")}},${ESPERA_MAXIMA_MS})}catch(e){}})()`;
