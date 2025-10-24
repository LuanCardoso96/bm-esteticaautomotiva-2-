import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { auth } from '@/firebase/config';
import { getRedirectResult } from 'firebase/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function DebugAuth() {
  const { user, isLoading, isAdmin } = useAuth();
  const [debugInfo, setDebugInfo] = useState({});
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Capturar logs do console
    const originalLog = console.log;
    const originalError = console.error;
    
    console.log = (...args) => {
      originalLog(...args);
      setLogs(prev => [...prev.slice(-9), { type: 'log', message: args.join(' '), time: new Date().toLocaleTimeString() }]);
    };
    
    console.error = (...args) => {
      originalError(...args);
      setLogs(prev => [...prev.slice(-9), { type: 'error', message: args.join(' '), time: new Date().toLocaleTimeString() }]);
    };

    // Informações de debug
    const info = {
      userAgent: navigator.userAgent,
      isMobile: /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
      isPWA: window.matchMedia('(display-mode: standalone)').matches,
      protocol: window.location.protocol,
      hostname: window.location.hostname,
      authDomain: auth.config.authDomain,
      projectId: auth.config.projectId,
      currentUser: auth.currentUser?.email || 'Nenhum usuário',
      persistence: 'Múltipla (IndexedDB → LocalStorage → SessionStorage)'
    };
    
    setDebugInfo(info);

    return () => {
      console.log = originalLog;
      console.error = originalError;
    };
  }, []);

  const testRedirect = async () => {
    try {
      const result = await getRedirectResult(auth);
      if (result?.user) {
        console.log("✅ Teste Redirect OK:", result.user.email);
      } else {
        console.log("ℹ️ Teste Redirect: Nenhum resultado");
      }
    } catch (error) {
      console.error("❌ Teste Redirect Error:", error.code, error.message);
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🔧 Debug Auth
            <Badge variant={user ? "default" : "secondary"}>
              {user ? `Logado: ${user.email}` : "Não logado"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold">Status:</h4>
              <p>Loading: {isLoading ? "Sim" : "Não"}</p>
              <p>Admin: {isAdmin ? "Sim" : "Não"}</p>
              <p>Usuário: {user ? user.email : "Nenhum"}</p>
            </div>
            <div>
              <h4 className="font-semibold">Ambiente:</h4>
              <p>Mobile: {debugInfo.isMobile ? "Sim" : "Não"}</p>
              <p>PWA: {debugInfo.isPWA ? "Sim" : "Não"}</p>
              <p>Protocolo: {debugInfo.protocol}</p>
            </div>
          </div>

          {/* Botões de teste */}
          <div className="flex gap-2">
            <Button onClick={testRedirect} variant="outline">
              Testar Redirect
            </Button>
            <Button onClick={clearLogs} variant="outline">
              Limpar Logs
            </Button>
          </div>

          {/* Logs */}
          <div>
            <h4 className="font-semibold mb-2">Logs Recentes:</h4>
            <div className="bg-gray-100 p-3 rounded max-h-40 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-500">Nenhum log ainda</p>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className={`text-sm ${log.type === 'error' ? 'text-red-600' : 'text-gray-700'}`}>
                    <span className="text-gray-500">[{log.time}]</span> {log.message}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Informações técnicas */}
          <div>
            <h4 className="font-semibold mb-2">Configuração Firebase:</h4>
            <div className="bg-gray-50 p-3 rounded text-sm">
              <p>Auth Domain: {debugInfo.authDomain}</p>
              <p>Project ID: {debugInfo.projectId}</p>
              <p>Persistence: {debugInfo.persistence}</p>
              <p>Current User: {debugInfo.currentUser}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
