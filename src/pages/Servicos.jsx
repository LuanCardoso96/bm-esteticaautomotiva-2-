import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Sparkles, Star, Award, Clock, Info, CheckCircle2, Calendar
} from "lucide-react";
import { getServicos } from "@/services/firebaseServices";

// Serviços padrão como fallback
const defaultServicos = [
  { 
    id: 1, 
    nome: "Polimento Comercial", 
    categoria: "estetica", 
    descricao: "Polimento básico para revitalizar o brilho da pintura do seu veículo", 
    preco_base: 500, 
    duracao_estimada: 4, 
    ativo: true,
    destaque: false
  },
  { 
    id: 2, 
    nome: "Polimento Técnico", 
    categoria: "estetica", 
    descricao: "Polimento profissional avançado com remoção de imperfeições e acabamento premium", 
    preco_base: 1200, 
    duracao_estimada: 8, 
    ativo: true,
    destaque: true
  },
  { 
    id: 3, 
    nome: "Vitrificação", 
    categoria: "protecao", 
    descricao: "Proteção cerâmica de alta performance para sua pintura com durabilidade superior", 
    preco_base: 1200, 
    duracao_estimada: 6, 
    ativo: true,
    destaque: true
  },
  { 
    id: 4, 
    nome: "Cristalização / Proteção", 
    categoria: "protecao", 
    descricao: "Proteção de pintura com durabilidade de até 8 meses. Modelos disponíveis de 1 a 3 anos", 
    preco_base: 250, 
    duracao_estimada: 3, 
    ativo: true,
    destaque: false,
    detalhes: "Duração de até 8 meses. Temos modelos de proteção de 1 ano até 3 anos."
  },
  { 
    id: 5, 
    nome: "Enceramento Profissional", 
    categoria: "estetica", 
    descricao: "Aplicação profissional de cera premium para brilho intenso e proteção", 
    preco_base: 250, 
    duracao_estimada: 2, 
    ativo: true,
    destaque: false
  }
];

// Definição das categorias com informações
const categorias = {
  estetica: {
    nome: "Estética",
    descricao: "Serviços para revitalização e embelezamento do seu veículo",
    icon: Sparkles,
    cor: "from-blue-600 to-cyan-600"
  },
  protecao: {
    nome: "Proteção",
    descricao: "Proteção de alta performance para preservar a pintura",
    icon: Star,
    cor: "from-purple-600 to-pink-600"
  },
  detalhamento: {
    nome: "Detalhamento",
    descricao: "Cuidados minuciosos para cada detalhe do seu veículo",
    icon: Award,
    cor: "from-gold to-yellow-600"
  },
  restauracao: {
    nome: "Restauração",
    descricao: "Recuperação e restauração profissional",
    icon: CheckCircle2,
    cor: "from-green-600 to-emerald-600"
  },
  personalizacao: {
    nome: "Personalização",
    descricao: "Customize seu veículo com exclusividade",
    icon: Star,
    cor: "from-orange-600 to-red-600"
  },
  funilaria_pintura: {
    nome: "Funilaria e Pintura",
    descricao: "Serviços completos de reparo e pintura",
    icon: Award,
    cor: "from-slate-600 to-gray-600"
  },
  acessorios: {
    nome: "Acessórios",
    descricao: "Instalação e personalização com acessórios premium",
    icon: Sparkles,
    cor: "from-indigo-600 to-blue-600"
  }
};

export default function Servicos() {
  const navigate = useNavigate();
  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServicos = async () => {
      try {
        const result = await getServicos();
        if (result.success && result.data.length > 0) {
          // Filtrar apenas serviços ativos
          const servicosAtivos = result.data.filter(s => s.ativo);
          setServicos(servicosAtivos);
        } else {
          // Se não houver serviços no Firestore, usa os padrões
          setServicos(defaultServicos);
        }
      } catch (error) {
        console.error("Erro ao buscar serviços:", error);
        setServicos(defaultServicos);
      } finally {
        setLoading(false);
      }
    };

    fetchServicos();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-white text-xl">Carregando serviços...</p>
        </div>
      </div>
    );
  }

  // Agrupar serviços por categoria
  const servicosPorCategoria = servicos.reduce((acc, servico) => {
    const cat = servico.categoria || 'estetica';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(servico);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-800 to-slate-800 py-24 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-gold/10 to-yellow-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - Compacto e Luxuoso */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold/30 to-yellow-500/30 px-5 py-2 rounded-full border-2 border-gold/50 mb-5 backdrop-blur-sm shadow-xl shadow-gold/20"
          >
            <Award className="w-4 h-4 text-gold" />
            <span className="text-gold font-bold text-xs tracking-widest uppercase">Excelência Premium</span>
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-gold to-white bg-clip-text text-transparent drop-shadow-2xl tracking-tight">
            Nossos Serviços
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Serviços premium de estética automotiva com tecnologia de ponta
          </p>
          
          {/* Decorative Line Luxuosa */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6 max-w-xs"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500 to-transparent blur-sm"></div>
          </motion.div>
        </motion.div>

        {/* Categorias de Serviços */}
        {Object.entries(servicosPorCategoria).map(([categoriaKey, servicosCategoria], catIndex) => {
          const categoria = categorias[categoriaKey] || {
            nome: categoriaKey,
            descricao: "",
            icon: Sparkles,
            cor: "from-blue-600 to-cyan-600"
          };
          const Icon = categoria.icon;

          return (
            <motion.div
              key={categoriaKey}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.2 }}
              className="mb-20"
            >
              {/* Category Header */}
              <div className="mb-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${categoria.cor} shadow-2xl`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                      {categoria.nome}
                    </h2>
                    <p className="text-lg text-gray-300 mt-1">
                      {categoria.descricao}
                    </p>
                  </div>
                </div>
                <div className="h-1 w-32 bg-gradient-to-r from-gold to-transparent rounded-full"></div>
              </div>

              {/* Services Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicosCategoria.map((servico, index) => (
                  <motion.div
                    key={servico.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: catIndex * 0.2 + index * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                  >
                    <Card className={`group overflow-hidden hover:shadow-2xl shadow-xl transition-all duration-500 border-2 bg-gradient-to-br from-slate-700/95 to-blue-700/95 backdrop-blur-xl hover:scale-105 h-full flex flex-col relative ${
                      servico.destaque 
                        ? 'border-gold shadow-gold/30' 
                        : 'border-white/30 hover:border-blue-400/60'
                    }`}>
                      {/* Premium Badge */}
                      {servico.destaque && (
                        <div className="absolute top-0 right-0 bg-gradient-to-r from-gold to-yellow-600 text-black px-4 py-1.5 rounded-bl-xl rounded-tr-xl font-bold text-xs flex items-center gap-1 shadow-lg z-10">
                          <Star className="w-3.5 h-3.5 fill-black" />
                          DESTAQUE
                        </div>
                      )}

                      <CardHeader className="pb-4">
                        <CardTitle className="text-2xl font-bold text-white group-hover:text-gold transition-colors duration-300 pr-20">
                          {servico.nome}
                        </CardTitle>
                        
                        {/* Price Badge */}
                        <div className="flex items-center gap-3 mt-4">
                          <Badge className="bg-gradient-to-r from-gold to-yellow-600 text-black font-bold text-base px-4 py-1.5">
                            A partir de R$ {servico.preco_base.toFixed(2)}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="flex-grow flex flex-col">
                        <p className="text-gray-300 text-base leading-relaxed mb-4 flex-grow">
                          {servico.descricao}
                        </p>

                        {/* Additional Details */}
                        {servico.detalhes && (
                          <div className="bg-blue-800/60 border border-blue-400/50 rounded-lg p-3 mb-4">
                            <div className="flex items-start gap-2">
                              <Info className="w-4 h-4 text-blue-200 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-100 leading-relaxed">
                                {servico.detalhes}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Duration */}
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <Clock className="w-4 h-4" />
                          <span>Duração estimada: {servico.duracao_estimada}h</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-slate-700/80 to-blue-700/80 backdrop-blur-xl border-2 border-white/30 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pronto para dar um UP no seu carro?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Agende agora e garanta o melhor serviço de estética automotiva da região
            </p>
            <Button 
              onClick={() => navigate('/Agendamento')}
              className="bg-gradient-to-r from-gold to-yellow-600 text-black hover:from-yellow-600 hover:to-gold font-bold text-lg px-12 py-7 rounded-xl shadow-2xl hover:scale-110 transition-all duration-300"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Agendar Serviço
              <Sparkles className="w-6 h-6 ml-3" />
            </Button>
          </div>
        </motion.div>

        {/* Important Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 bg-gradient-to-r from-blue-900/60 to-purple-900/60 backdrop-blur-xl border-2 border-blue-400/40 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <Info className="w-6 h-6 text-blue-300" />
            Informações Importantes
          </h3>
          <div className="text-gray-300 space-y-2 leading-relaxed">
            <p>• Todas as proteções são aplicadas mediante aos cuidados e manutenção que você tem com o veículo</p>
            <p>• Modelos de proteção disponíveis de 1 ano até 3 anos</p>
            <p>• Tire suas dúvidas diretamente com o profissional na hora da aplicação</p>
            <p>• Todos os serviços incluem garantia de qualidade</p>
            <p>• Produtos premium e certificados</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
