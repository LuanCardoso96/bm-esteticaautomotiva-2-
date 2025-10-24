import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { getAgendamentos, getAllUsers } from "@/services/firebaseServices";

export default function AdminDashboard() {
  const [agendamentos, setAgendamentos] = React.useState([]);
  const [clientes, setClientes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [agendamentosResult, clientesResult] = await Promise.all([
          getAgendamentos(),
          getAllUsers()
        ]);

        if (agendamentosResult.success) {
          setAgendamentos(agendamentosResult.data);
        }
        if (clientesResult.success) {
          setClientes(clientesResult.data);
        }
      } catch (error) {
        console.error("Erro ao buscar dados do dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calcular estatísticas
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  
  const agendamentosHoje = agendamentos.filter(a => {
    const dataAgendamento = new Date(a.data_agendamento);
    dataAgendamento.setHours(0, 0, 0, 0);
    return dataAgendamento.getTime() === hoje.getTime();
  });

  const servicosConcluidos = agendamentos.filter(a => a.status === 'concluido');

  const receitaMensal = agendamentos
    .filter(a => {
      const dataAgendamento = new Date(a.data_agendamento);
      return dataAgendamento.getMonth() === hoje.getMonth() && 
             dataAgendamento.getFullYear() === hoje.getFullYear() &&
             a.status === 'concluido';
    })
    .reduce((total, a) => total + (a.valor_total || 0), 0);

  const stats = [
    {
      title: "Total de Clientes",
      value: clientes.length,
      icon: Users,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Agendamentos Hoje",
      value: agendamentosHoje.length,
      icon: Calendar,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Receita Mensal",
      value: `R$ ${receitaMensal.toFixed(2)}`,
      icon: DollarSign,
      color: "from-green-500 to-green-600"
    },
    {
      title: "Serviços Concluídos",
      value: servicosConcluidos.length,
      icon: TrendingUp,
      color: "from-gold to-gold-dark"
    }
  ];

  // Pegar os últimos 5 agendamentos
  const agendamentosRecentes = agendamentos
    .sort((a, b) => new Date(b.data_agendamento) - new Date(a.data_agendamento))
    .slice(0, 5);

  // Pegar os últimos 5 clientes
  const clientesRecentes = clientes
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-700 text-xl">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 text-gold">Dashboard Administrativo</h1>
          <p className="text-xl text-gray-700">Visão geral do negócio</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white border-2 border-gray-200 hover:border-gold transition-all shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="bg-white border-2 border-gray-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-gold">Agendamentos Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              {agendamentosRecentes.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhum agendamento ainda.</p>
              ) : (
                <div className="space-y-4">
                  {agendamentosRecentes.map(agendamento => (
                    <div key={agendamento.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-semibold text-black">{agendamento.cliente_nome}</p>
                        <p className="text-sm text-gray-600">{agendamento.veiculo_modelo}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold font-semibold">R$ {agendamento.valor_total?.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">{new Date(agendamento.data_agendamento).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-gray-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-gold">Novos Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              {clientesRecentes.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhum cliente cadastrado ainda.</p>
              ) : (
                <div className="space-y-4">
                  {clientesRecentes.map(cliente => (
                    <div key={cliente.uid} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-semibold text-black">{cliente.full_name || cliente.email}</p>
                        <p className="text-sm text-gray-600">{cliente.telefone || 'Sem telefone'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold font-semibold">{cliente.pontos_fidelidade || 0} pts</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
