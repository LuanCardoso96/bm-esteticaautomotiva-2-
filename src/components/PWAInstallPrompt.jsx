import { useEffect, useMemo, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Button } from './ui/button';
import { X, Download, RefreshCw } from 'lucide-react';

// Throttle em dias para re-exibir após "Agora não"
const DISMISS_DAYS = 7;
const DISMISS_KEY = 'pwa_install_dismiss_until';

export function PWAInstallPrompt() {
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered:', r);
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });

  const isStandalone = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      // iOS
      window.navigator.standalone === true
    );
  }, []);

  const isIOS = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    // iOS Safari / WebKit
    return /iPad|iPhone|iPod/.test(ua) && /WebKit/i.test(ua) && !/CriOS/i.test(ua);
  }, []);

  // Verifica se usuário “dispensou” recentemente
  const isDismissedWindowOpen = useMemo(() => {
    try {
      const ts = localStorage.getItem(DISMISS_KEY);
      if (!ts) return false;
      const until = Number(ts);
      return Date.now() < until;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Se já está instalado, não mostra nada
    if (isStandalone) {
      setShowInstallPrompt(false);
      setShowIOSHelp(false);
      return;
    }

    // iOS não dispara beforeinstallprompt ⇒ mostrar instrução
    if (isIOS && !isDismissedWindowOpen) {
      setShowIOSHelp(true);
    }

    const onBeforeInstallPrompt = (e) => {
      // Android/Chrome: impede a mini-infobar nativa
      e.preventDefault();
      setDeferredPrompt(e);
      if (!isDismissedWindowOpen) {
        setShowInstallPrompt(true);
      }
    };

    const onAppInstalled = () => {
      // Usuário instalou: fecha tudo
      setShowInstallPrompt(false);
      setShowIOSHelp(false);
      setDeferredPrompt(null);
      console.log('PWA instalado (evento appinstalled).');
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [isStandalone, isIOS, isDismissedWindowOpen]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('PWA: usuário aceitou a instalação');
      } else {
        console.log('PWA: usuário cancelou a instalação');
      }
    } catch (e) {
      console.error('Erro ao solicitar instalação PWA:', e);
    } finally {
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  const snooze = () => {
    try {
      const until = Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000;
      localStorage.setItem(DISMISS_KEY, String(until));
    } catch (error) {
      console.warn('Erro ao salvar dismiss:', error);
    }
  };

  const closeAll = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
    setShowInstallPrompt(false);
    setShowIOSHelp(false);
  };

  const closeInstall = () => {
    snooze();
    setShowInstallPrompt(false);
    setShowIOSHelp(false);
  };

  return (
    <>
      {/* Prompt de Instalação (Android/Chrome) */}
      {showInstallPrompt && (
        <div
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40 animate-in slide-in-from-bottom duration-300"
          role="dialog"
          aria-live="polite"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-2xl p-4 flex items-start gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Download className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">
                Instale nosso App
              </h3>
              <p className="text-sm text-blue-50 mb-3">
                Adicione à tela inicial para acesso rápido e experiência melhor!
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={handleInstallClick}
                  className="bg-white text-blue-600 hover:bg-blue-50 flex-1"
                  size="sm"
                >
                  Instalar
                </Button>
                <Button
                  onClick={closeInstall}
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                  size="sm"
                >
                  Agora não
                </Button>
              </div>
            </div>
            <button
              onClick={closeInstall}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Guia para iOS (não existe beforeinstallprompt) */}
      {showIOSHelp && (
        <div
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40 animate-in slide-in-from-bottom duration-300"
          role="dialog"
          aria-live="polite"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-2xl p-4 flex items-start gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Download className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Adicionar à Tela de Início (iOS)</h3>
              <p className="text-sm text-blue-50 mb-3">
                No Safari, toque no botão <strong>Compartilhar</strong> e depois em <strong>Adicionar à Tela de Início</strong>.
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={closeInstall}
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                  size="sm"
                >
                  Entendi
                </Button>
              </div>
            </div>
            <button
              onClick={closeInstall}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Prompt de Atualização (SW) */}
      {needRefresh && (
        <div
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40 animate-in slide-in-from-bottom duration-300"
          role="dialog"
          aria-live="polite"
        >
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow-2xl p-4 flex items-start gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <RefreshCw className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Atualização disponível</h3>
              <p className="text-sm text-green-50 mb-3">
                Nova versão disponível! Clique para atualizar.
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => updateServiceWorker(true)}
                  className="bg-white text-green-600 hover:bg-green-50 flex-1"
                  size="sm"
                >
                  Atualizar
                </Button>
                <Button
                  onClick={() => {
                    snooze();
                    closeAll();
                  }}
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                  size="sm"
                >
                  Depois
                </Button>
              </div>
            </div>
            <button
              onClick={() => {
                snooze();
                closeAll();
              }}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Toast de Offline Ready */}
      {offlineReady && (
        <div
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-40 animate-in slide-in-from-bottom duration-300"
          role="status"
          aria-live="polite"
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg shadow-2xl p-4 flex items-start gap-3">
            <div className="flex-1">
              <h3 className="font-semibold mb-1">App pronto para uso offline</h3>
              <p className="text-sm text-gray-300">
                Agora você pode usar o app mesmo sem internet!
              </p>
            </div>
            <button
              onClick={closeAll}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
