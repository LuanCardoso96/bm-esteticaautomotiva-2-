// Constantes de configuração
export const ADMIN_EMAIL = 'luancr71996@gmail.com';

// Detectar se deve usar redirect (mobile ou PWA)
export const shouldUseRedirect = () => {
  const ua = navigator.userAgent || '';
  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isPWA = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  
  return isMobile || isPWA;
};
