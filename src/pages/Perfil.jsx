import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { User, Award, Calendar, X, Star, Sparkles, Trophy, Gift, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { motion } from "framer-motion";

import PerfilInfo from "../components/perfil/PerfilInfo";
import CodigoIndicacao from "../components/perfil/CodigoIndicacao";
import { useAuth } from "@/hooks/useAuth";
import { getAgendamentosByUser } from "@/services/firebaseServices";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/config";

export default function Perfil() {
  const { user, isLoading } = useAuth();
  const [cliente, setCliente] = React.useState(null);
  const [historico, setHistorico] = React.useState([]);
  const [agendamentos, setAgendamentos] = React.useState([]);
  const [expandedImage, setExpandedImage] = React.useState(null);
  const [loadingData, setLoadingData] = React.useState(true);

  const statusColors = {
    pendente: "bg-yellow-500 text-black",
    confirmado: "bg-blue-500 text-white",
    em_andamento: "bg-purple-500 text-white",
    concluido: "bg-green-500 text-white",
    cancelado: "bg-red-500 text-white"
  };

  const statusLabels = {
    pendente: "Pendente",
    confirmado: "Confirmado",
    em_andamento: "Em Andamento",
    concluido: "Concluído",
    cancelado: "Cancelado"
  };

  React.useEffect(() => {
    const fetchData = async () => {
      if (!user?.uid) {
        console.log("⚠️ Perfil: Usuário não está logado");
        setLoadingData(false);
        return;
      }

      console.log("🔍 Perfil: Buscando dados para usuário:", user.uid);

      try {
        // Buscar dados do cliente
        const clienteRef = doc(db, 'cliente', user.uid);
        const clienteDoc = await getDoc(clienteRef);
        
        if (clienteDoc.exists()) {
          setCliente(clienteDoc.data());
          console.log("✅ Perfil: Dados do cliente carregados");
        } else {
          console.log("⚠️ Perfil: Cliente não encontrado no Firestore");
        }

        // Buscar agendamentos do usuário
        console.log("🔍 Perfil: Buscando agendamentos...");
        const agendamentosResult = await getAgendamentosByUser(user.uid);
        
        console.log("📋 Perfil: Resultado da busca:", agendamentosResult);
        
        if (agendamentosResult.success) {
          console.log(`✅ Perfil: ${agendamentosResult.data.length} agendamentos encontrados`);
          
          // Separar agendamentos futuros e histórico
          const hoje = new Date();
          hoje.setHours(0, 0, 0, 0);
          const futuros = [];
          const passados = [];
          
          agendamentosResult.data.forEach((agend, index) => {
            console.log(`📅 Agendamento ${index + 1}:`, {
              id: agend.id,
              data: agend.data,
              data_formatada: agend.data_formatada,
              horario: agend.horario,
              status: agend.status,
              veiculo: agend.veiculo_modelo
            });
            
            // Agendamentos futuros ou pendentes/confirmados/em andamento
            if (agend.status !== 'concluido' && agend.status !== 'cancelado') {
              futuros.push(agend);
              console.log(`  ➡️ Adicionado aos agendamentos (status: ${agend.status})`);
            } 
            // Histórico: concluídos ou cancelados
            else if (agend.status === 'concluido' || agend.status === 'cancelado') {
              passados.push(agend);
              console.log(`  ➡️ Adicionado ao histórico (status: ${agend.status})`);
            }
          });
          
          console.log(`📊 Total: ${futuros.length} agendamentos ativos, ${passados.length} no histórico`);
          
          setAgendamentos(futuros);
          setHistorico(passados);
        } else {
          console.error("❌ Perfil: Erro ao buscar agendamentos:", agendamentosResult.error);
        }
      } catch (error) {
        console.error("❌ Perfil: Erro ao buscar dados do perfil:", error);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, [user]);

  if (isLoading || loadingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-800 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-white text-xl">Carregando perfil...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-800 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl">Você precisa estar logado para acessar esta página.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-800 to-slate-800 py-24 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-gold/10 to-yellow-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold/20 to-yellow-500/20 px-6 py-2 rounded-full border border-gold/30 mb-6"
          >
            <Trophy className="w-5 h-5 text-gold" />
            <span className="text-gold font-semibold text-sm tracking-wider uppercase">Área do Cliente VIP</span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
            Meu Perfil
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Acompanhe seu histórico, recompensas e benefícios exclusivos
          </p>

          {/* Decorative Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 max-w-md"
          />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <PerfilInfo user={user} cliente={cliente} />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-gold/25 to-yellow-500/25 backdrop-blur-xl border-2 border-gold shadow-2xl h-full">
              <CardHeader className="border-b border-gold/30">
                <CardTitle className="text-white flex items-center gap-3 font-bold text-xl">
                  <div className="bg-gradient-to-r from-gold to-yellow-600 p-2 rounded-lg">
                    <Trophy className="w-6 h-6 text-black" />
                  </div>
                  Pontos de Fidelidade
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-center">
                  <motion.p 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.4 }}
                    className="text-7xl font-bold text-gold mb-3 drop-shadow-2xl"
                  >
                    {cliente?.pontos_fidelidade || 0}
                  </motion.p>
                  <p className="text-white font-semibold text-lg">pontos acumulados</p>
                  <div className="mt-6 pt-6 border-t border-gold/30">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-200">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span>Continue acumulando e ganhe descontos!</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <CodigoIndicacao cliente={cliente} />
        </div>

        <Tabs defaultValue="historico" className="space-y-8">
          <TabsList className="bg-gradient-to-r from-slate-800/80 to-blue-800/80 backdrop-blur-xl border-2 border-white/20 p-1.5 shadow-xl">
            <TabsTrigger 
              value="historico" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-yellow-600 data-[state=active]:text-black data-[state=active]:shadow-lg text-white font-semibold px-6 py-3 rounded-lg transition-all"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Histórico
            </TabsTrigger>
            <TabsTrigger 
              value="agendamentos" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-yellow-600 data-[state=active]:text-black data-[state=active]:shadow-lg text-white font-semibold px-6 py-3 rounded-lg transition-all"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Agendamentos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="historico">
            <div className="grid md:grid-cols-2 gap-8">
              {historico.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-slate-700/95 to-blue-700/95 backdrop-blur-xl border-2 border-white/30 shadow-2xl hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader className="border-b border-white/10">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-white text-lg font-bold flex items-center gap-2">
                          <Star className="w-5 h-5 text-gold" />
                          {format(new Date(item.data_conclusao), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </CardTitle>
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold px-3 py-1.5 shadow-lg">
                          +{item.pontos_ganhos || 0} pts
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                      <div>
                        <p className="text-sm text-gray-300 mb-3 font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-gold" />
                          Serviços Realizados:
                        </p>
                        <ul className="space-y-2">
                          {item.servicos_realizados?.map((s, i) => (
                            <li key={i} className="text-white text-sm font-medium bg-slate-700/50 p-2 rounded-lg border border-white/10">
                              • {s}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <p className="text-sm text-gray-300 mb-1">Valor Pago: </p>
                        <p className="text-gold font-bold text-2xl">R$ {item.valor_pago?.toFixed(2)}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              {historico.length === 0 && (
                <Card className="bg-gradient-to-br from-slate-800/95 to-blue-800/95 backdrop-blur-xl border-2 border-white/20 col-span-2 shadow-2xl">
                  <CardContent className="py-16 text-center">
                    <Calendar className="w-20 h-20 mx-auto mb-6 text-gray-400" />
                    <p className="text-gray-300 text-lg">Nenhum serviço realizado ainda</p>
                    <p className="text-gray-400 text-sm mt-2">Faça seu primeiro agendamento e comece a acumular pontos!</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="agendamentos">
            <div className="grid md:grid-cols-2 gap-8">
              {agendamentos.map((agendamento, index) => (
                <motion.div
                  key={agendamento.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-slate-700/95 to-blue-700/95 backdrop-blur-xl border-2 border-white/30 shadow-2xl hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader className="border-b border-white/10">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-white text-lg font-bold flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-blue-400" />
                          {agendamento.data_formatada} às {agendamento.horario}
                        </CardTitle>
                        <Badge className={`${statusColors[agendamento.status]} font-bold px-3 py-1.5 shadow-lg`}>
                          {statusLabels[agendamento.status]}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                      <div>
                        <p className="text-sm text-gray-300 font-medium mb-2">Veículo:</p>
                        <div className="text-white font-semibold text-lg bg-slate-700/50 p-3 rounded-lg border border-white/10">
                          <p>{agendamento.veiculo_modelo}</p>
                          {agendamento.veiculo_placa && (
                            <p className="text-sm text-gray-300 mt-1">Placa: {agendamento.veiculo_placa}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-300 mb-3 font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-gold" />
                          Serviços:
                        </p>
                        <ul className="space-y-2">
                          {agendamento.servicos?.map((s, i) => (
                            <li key={i} className="text-white text-sm font-medium bg-slate-700/50 p-2 rounded-lg border border-white/10">
                              • {s.nome}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-4 border-t-2 border-white/10">
                        {agendamento.desconto_aplicado > 0 && (
                          <p className="text-sm text-gray-300 mb-2">
                            Desconto: <span className="text-green-400 font-semibold">{agendamento.desconto_aplicado}%</span>
                          </p>
                        )}
                        <p className="text-gold font-bold text-2xl">
                          Total: R$ {(agendamento.valor_final || agendamento.valor_total)?.toFixed(2)}
                        </p>
                        {agendamento.carro_pronto && (
                          <Badge className="bg-green-600 text-white mt-3 font-bold">
                            ✓ Carro Pronto para Retirada!
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {agendamentos.length === 0 && (
                <Card className="bg-gradient-to-br from-slate-800/95 to-blue-800/95 backdrop-blur-xl border-2 border-white/20 col-span-2 shadow-2xl">
                  <CardContent className="py-16 text-center">
                    <Calendar className="w-20 h-20 mx-auto mb-6 text-gray-400" />
                    <p className="text-gray-300 text-lg">Nenhum agendamento encontrado</p>
                    <p className="text-gray-400 text-sm mt-2">Reserve um horário e transforme seu veículo!</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <Dialog open={!!expandedImage} onOpenChange={() => setExpandedImage(null)}>
          <DialogContent className="max-w-4xl bg-gradient-to-br from-slate-900 to-blue-900 border-2 border-gold shadow-2xl">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setExpandedImage(null)}
              className="absolute top-2 right-2 text-gold hover:bg-gold/20 hover:text-white z-50 rounded-full"
            >
              <X className="w-6 h-6" />
            </Button>
            {expandedImage && (
              <img 
                src={expandedImage} 
                alt="Ampliada" 
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
