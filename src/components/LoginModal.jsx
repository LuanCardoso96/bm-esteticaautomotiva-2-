import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginModal({ isOpen, onClose }) {
  const { loginWithGoogle, isLoading } = useAuth();
  const [error, setError] = React.useState('');

  const handleGoogleLogin = async () => {
    setError('');
    try {
      const result = await loginWithGoogle();
      if (result.success) {
        onClose(); // Close modal on successful login
      } else {
        const errorMessage = result.error || 'Erro ao fazer login com Google. Tente novamente.';
        if (errorMessage.includes('popup-closed')) {
          setError('Login cancelado. Tente novamente.');
        } else if (errorMessage.includes('unauthorized-domain')) {
          setError('Domínio não autorizado. Configure o Firebase para permitir este domínio.');
        } else {
          setError(errorMessage);
        }
      }
    } catch (error) {
      console.error('Erro no login:', error);
      setError('Erro inesperado. Verifique sua conexão e tente novamente.');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-slate-900 to-blue-900 text-white border-2 border-gold">
        <DialogHeader>
          <DialogTitle className="text-gold text-3xl font-bold text-center">Faça Login</DialogTitle>
          <DialogDescription className="text-gray-300 text-center text-lg mt-2">
            Entre com sua conta Google para acessar a área do cliente
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Alert variant="destructive" className="mb-6 bg-red-500/20 border-red-500">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription className="text-white">{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          <Button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white text-gray-900 hover:bg-gray-100 font-bold text-lg py-7 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isLoading ? (
              'Entrando...'
            ) : (
              <>
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continuar com Google
              </>
            )}
          </Button>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              Ao fazer login, você concorda com nossos <br />
              <span className="text-gold hover:underline cursor-pointer">Termos de Serviço</span> e{' '}
              <span className="text-gold hover:underline cursor-pointer">Política de Privacidade</span>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
