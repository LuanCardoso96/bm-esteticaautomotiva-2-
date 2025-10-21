import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();
const ADMIN_EMAIL = 'luancr71996@gmail.com';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // Verificar se é admin
          const userIsAdmin = firebaseUser.email === ADMIN_EMAIL;
          setIsAdmin(userIsAdmin);

          // Buscar ou criar dados do usuário no Firestore
          const userDocRef = doc(db, 'cliente', firebaseUser.uid);
          
          try {
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
              // Criar novo usuário no Firestore
              const userData = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                full_name: firebaseUser.displayName || 'Usuário',
                foto_perfil: firebaseUser.photoURL || '',
                created_at: new Date().toISOString(),
                isAdmin: userIsAdmin,
                pontos_fidelidade: 0,
                desconto_disponivel: 0,
                telefone: '',
                endereco: '',
                cidade: '',
                estado: '',
                codigo_indicacao: `${firebaseUser.email.split('@')[0].toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
                lgpd_consentimento: false
              };
              await setDoc(userDocRef, userData);
              setUser(userData);
            } else {
              const userData = userDoc.data();
              setUser({ ...userData, uid: firebaseUser.uid });
              setIsAdmin(userData.isAdmin || firebaseUser.email === ADMIN_EMAIL);
            }
          } catch (firestoreError) {
            console.error("Erro ao acessar Firestore:", firestoreError);
            // Se houver erro no Firestore, ainda permite login com dados básicos
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              full_name: firebaseUser.displayName || 'Usuário',
              foto_perfil: firebaseUser.photoURL || '',
              isAdmin: userIsAdmin,
              pontos_fidelidade: 0,
              desconto_disponivel: 0
            });
          }
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Erro no onAuthStateChanged:", error);
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      return { success: true, user: result.user };
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      sessionStorage.clear();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    isAdmin,
    loginWithGoogle,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
