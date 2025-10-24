import React from 'react';
import PropTypes from 'prop-types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Mail, User, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/firebase/config';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }) {
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const closeTimerRef = React.useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError('Nome completo é obrigatório.');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email é obrigatório.');
      return false;
    }
    if (!EMAIL_RE.test(formData.email)) {
      setError('Digite um email válido, por exemplo: nome@dominio.com');
      return false;
    }
    if (formData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem.');
      return false;
    }
    return true;
  };

  const resetState = () => {
    setSuccess(false);
    setError('');
    setIsLoading(false);
    setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
  };

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      console.log('🚀 Iniciando cadastro com email...');
      const { email, password, fullName } = formData;

      // 1) Criar usuário no Firebase Auth
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;
      console.log('✅ Usuário criado no Auth:', user.uid);

      // 2) Atualizar displayName (não aborte se falhar)
      try {
        await updateProfile(user, { displayName: fullName });
      } catch (err) {
        console.warn('⚠️ Falha ao atualizar displayName:', err);
      }

      // 3) Criar/atualizar doc no Firestore (merge para não sobrescrever futuros campos)
      const userData = {
        uid: user.uid,
        email: user.email,
        full_name: fullName,
        foto_perfil: '',
        created_at: new Date().toISOString(),
        isAdmin: false,
        pontos_fidelidade: 0,
        desconto_disponivel: 0,
        telefone: '',
        endereco: '',
        cidade: '',
        estado: '',
        codigo_indicacao: `${email.split('@')[0].toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        lgpd_consentimento: true
      };

      await setDoc(doc(db, 'cliente', user.uid), userData, { merge: true });
      console.log('✅ Documento do usuário salvo/mesclado no Firestore');

      setSuccess(true);

      // Fecha modal com um pequeno delay e limpa estado
      closeTimerRef.current = setTimeout(() => {
        onClose();
        resetState();
      }, 1500);
    } catch (error) {
      console.error('❌ Erro no cadastro:', error);
      const code = error?.code || '';

      switch (code) {
        case 'auth/email-already-in-use':
          setError('Este email já está em uso. Tente fazer login.');
          break;
        case 'auth/weak-password':
          setError('Senha muito fraca. Use pelo menos 6 caracteres.');
          break;
        case 'auth/invalid-email':
          setError('Email inválido. Verifique o formato.');
          break;
        case 'auth/network-request-failed':
          setError('Erro de rede. Verifique sua conexão com a internet.');
          break;
        case 'auth/operation-not-allowed':
          setError('Método de cadastro desabilitado. Ative Email/Password no Firebase.');
          break;
        case 'auth/too-many-requests':
          setError('Muitas tentativas. Aguarde alguns minutos e tente novamente.');
          break;
        default:
          setError('Erro ao criar conta. ' + (error?.message || 'Tente novamente.'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-gray-900 via-gray-800 to-black border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-gold mb-2">
            Criar Conta
          </DialogTitle>
          <p className="text-center text-gray-400 text-sm">
            Preencha os dados abaixo para criar sua conta
          </p>
        </DialogHeader>

        <div className="space-y-6">
          {success && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              <Alert className="bg-green-900/50 border-green-500 text-green-100">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-green-100">
                  Conta criada com sucesso! Fechando...
                </AlertDescription>
              </Alert>
            </motion.div>
          )}

          {error && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
              <Alert className="bg-red-900/50 border-red-500">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-white">{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium text-gray-300">
                Nome Completo *
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Seu nome completo"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-gold focus:ring-gold"
                  autoComplete="name"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                Email *
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-gold focus:ring-gold"
                  autoComplete="email"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-300">
                Senha *
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-gold focus:ring-gold"
                  autoComplete="new-password"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-300">
                Confirmar Senha *
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirme sua senha"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-gold focus:ring-gold"
                  autoComplete="new-password"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold text-black hover:bg-yellow-500 font-bold text-lg py-3 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Criando Conta...' : 'Criar Conta'}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-400">
              Já tem uma conta?{' '}
              <button onClick={onSwitchToLogin} className="text-gold hover:underline font-medium">
                Fazer Login
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Ao criar uma conta, você concorda com nossos <br />
              <span className="text-gold hover:underline cursor-pointer">Termos de Serviço</span> e{' '}
              <span className="text-gold hover:underline cursor-pointer">Política de Privacidade</span>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

RegisterModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSwitchToLogin: PropTypes.func.isRequired,
};
