import { useState, useEffect } from 'react';
import Layout from "./Layout.jsx";
import PublicHeader from "../components/PublicHeader.jsx";
import LoginModal from "../components/LoginModal.jsx";
import RegisterModal from "../components/RegisterModal.jsx";

import Home from "./Home";
import Servicos from "./Servicos";
import Agendamento from "./Agendamento";
import Perfil from "./Perfil";
import AdminDashboard from "./AdminDashboard";
import AdminAgendamentos from "./AdminAgendamentos";
import AdminClientes from "./AdminClientes";
import AdminServicos from "./AdminServicos";
import Notificacoes from "./Notificacoes";
import Portfolio from "./Portfolio";
import Projetos from "./Projetos";
import Depoimentos from "./Depoimentos";

import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const PAGES = {
    Home: Home,
    Servicos: Servicos,
    Agendamento: Agendamento,
    Perfil: Perfil,
    AdminDashboard: AdminDashboard,
    AdminAgendamentos: AdminAgendamentos,
    AdminClientes: AdminClientes,
    AdminServicos: AdminServicos,
    Notificacoes: Notificacoes,
    Portfolio: Portfolio,
    Projetos: Projetos,
    Depoimentos: Depoimentos,
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const navigate = useNavigate();
    const currentPage = _getCurrentPage(location.pathname);
    const { isAuthenticated, isLoading, isAdmin } = useAuth();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [hasRedirected, setHasRedirected] = useState(false);
    
    // Redirecionar após login bem-sucedido
    useEffect(() => {
      if (isAuthenticated && !isLoading && !hasRedirected) {
        const publicPages = ['/', '/portfolio', '/projetos', '/depoimentos', '/home'];
        const currentPath = location.pathname.toLowerCase();
        
        if (publicPages.includes(currentPath)) {
          setHasRedirected(true);
          const targetPage = isAdmin ? '/AdminDashboard' : '/Servicos';
          navigate(targetPage);
        }
      }
      
      if (!isAuthenticated && hasRedirected) {
        setHasRedirected(false);
      }
    }, [isAuthenticated, isLoading, isAdmin, hasRedirected, navigate, location.pathname]);
    
    // Loading state
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gold mx-auto mb-4"></div>
            <p className="text-white text-xl">Carregando...</p>
          </div>
        </div>
      );
    }
    
    // Páginas públicas (não requerem login)
    const publicPages = ['/', '/portfolio', '/projetos', '/depoimentos', '/home'];
    const isPublicPage = publicPages.includes(location.pathname.toLowerCase());
    
    // Se não está logado e está em página pública, usa header público
    if (!isAuthenticated && isPublicPage) {
      return (
        <>
          <PublicHeader onLoginClick={() => setShowLoginModal(true)} />
          <LoginModal 
            isOpen={showLoginModal} 
            onClose={() => setShowLoginModal(false)}
            onSwitchToRegister={() => {
              setShowLoginModal(false);
              setShowRegisterModal(true);
            }}
          />
          <RegisterModal 
            isOpen={showRegisterModal} 
            onClose={() => setShowRegisterModal(false)}
            onSwitchToLogin={() => {
              setShowRegisterModal(false);
              setShowLoginModal(true);
            }}
          />
          <div className="pt-16"> {/* Padding para compensar o header fixo */}
            <Routes>            
              <Route path="/" element={<Home />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/projetos" element={<Projetos />} />
              <Route path="/depoimentos" element={<Depoimentos />} />
            </Routes>
          </div>
        </>
      );
    }
    
    // Se não está logado e tenta acessar página privada, redireciona para home
    if (!isAuthenticated) {
      navigate('/');
      return null;
    }
    
    // Se está logado, usa layout com sidebar (permite acesso a todas as páginas)
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                <Route path="/" element={<Home />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/Servicos" element={<Servicos />} />
                <Route path="/Agendamento" element={<Agendamento />} />
                <Route path="/Perfil" element={<Perfil />} />
                <Route path="/AdminDashboard" element={<AdminDashboard />} />
                <Route path="/AdminAgendamentos" element={<AdminAgendamentos />} />
                <Route path="/AdminClientes" element={<AdminClientes />} />
                <Route path="/AdminServicos" element={<AdminServicos />} />
                <Route path="/Notificacoes" element={<Notificacoes />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/projetos" element={<Projetos />} />
                <Route path="/depoimentos" element={<Depoimentos />} />
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}
