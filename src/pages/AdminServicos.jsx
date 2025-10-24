import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, Edit, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getServicos, createServico, updateServico, deleteServico } from "@/services/firebaseServices";

export default function AdminServicos() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingServico, setEditingServico] = useState(null);
  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    nome: "",
    categoria: "estetica",
    descricao: "",
    preco_base: 0,
    duracao_estimada: 1,
    ativo: true,
    destaque: false,
    detalhes: ""
  });

  // Buscar serviços do Firestore
  useEffect(() => {
    fetchServicos();
  }, []);

  const fetchServicos = async () => {
    try {
      const result = await getServicos();
      if (result.success) {
        setServicos(result.data);
      } else {
        setError("Erro ao carregar serviços.");
      }
    } catch (err) {
      console.error("Erro ao buscar serviços:", err);
      setError("Erro ao carregar serviços.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nome: "",
      categoria: "estetica",
      descricao: "",
      preco_base: 0,
      duracao_estimada: 1,
      ativo: true,
      destaque: false,
      detalhes: ""
    });
    setEditingServico(null);
    setSuccess("");
    setError("");
  };

  const handleEdit = (servico) => {
    setEditingServico(servico);
    setFormData({
      nome: servico.nome || "",
      categoria: servico.categoria || "estetica",
      descricao: servico.descricao || "",
      preco_base: servico.preco_base || 0,
      duracao_estimada: servico.duracao_estimada || 1,
      ativo: servico.ativo !== undefined ? servico.ativo : true,
      destaque: servico.destaque || false,
      detalhes: servico.detalhes || ""
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.nome || !formData.descricao) {
      setError("Nome e descrição são obrigatórios.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      if (editingServico) {
        // Atualizar serviço existente
        const result = await updateServico(editingServico.id, formData);
        if (result.success) {
          setSuccess("Serviço atualizado com sucesso!");
          await fetchServicos();
          setTimeout(() => {
            setIsDialogOpen(false);
            resetForm();
          }, 1500);
        } else {
          setError(result.error || "Erro ao atualizar serviço.");
        }
      } else {
        // Criar novo serviço
        const result = await createServico(formData);
        if (result.success) {
          setSuccess("Serviço criado com sucesso!");
          await fetchServicos();
          setTimeout(() => {
            setIsDialogOpen(false);
            resetForm();
          }, 1500);
        } else {
          setError(result.error || "Erro ao criar serviço.");
        }
      }
    } catch (err) {
      console.error("Erro ao salvar serviço:", err);
      setError("Erro ao salvar serviço. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Deseja realmente excluir este serviço?")) {
      return;
    }

    try {
      const result = await deleteServico(id);
      if (result.success) {
        setSuccess("Serviço excluído com sucesso!");
        await fetchServicos();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Erro ao excluir serviço.");
        setTimeout(() => setError(""), 3000);
      }
    } catch (err) {
      console.error("Erro ao excluir serviço:", err);
      setError("Erro ao excluir serviço. Tente novamente.");
      setTimeout(() => setError(""), 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-700 text-xl">Carregando serviços...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {success && (
          <Alert className="mb-6 bg-green-50 border-green-500">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 font-semibold">{success}</AlertDescription>
          </Alert>
        )}
        
        {error && (
          <Alert className="mb-6 bg-red-50 border-red-500">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <AlertDescription className="text-red-800 font-semibold">{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-bold mb-4 text-gold">Gerenciar Serviços</h1>
            <p className="text-xl text-gray-700">Configure os serviços oferecidos</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} className="bg-gold text-black hover:bg-yellow-600">
                <Plus className="w-4 h-4 mr-2" />
                Novo Serviço
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white border-2 border-gray-200 text-black max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-gold">
                  {editingServico ? 'Editar Serviço' : 'Novo Serviço'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-700">Nome do Serviço</Label>
                  <Input
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    className="bg-white border-gray-300 text-black"
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Categoria</Label>
                  <Select value={formData.categoria} onValueChange={(v) => setFormData({...formData, categoria: v})}>
                    <SelectTrigger className="bg-white border-gray-300 text-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acessorios">Acessórios</SelectItem>
                      <SelectItem value="restauracao">Restauração</SelectItem>
                      <SelectItem value="funilaria_pintura">Funilaria e Pintura</SelectItem>
                      <SelectItem value="personalizacao">Personalização</SelectItem>
                      <SelectItem value="protecao">Proteção</SelectItem>
                      <SelectItem value="estetica">Estética</SelectItem>
                      <SelectItem value="detalhamento">Detalhamento</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-gray-700">Descrição</Label>
                  <Textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                    className="bg-white border-gray-300 text-black"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-700">A partir de (R$)</Label>
                    <Input
                      type="number"
                      value={formData.preco_base}
                      onChange={(e) => setFormData({...formData, preco_base: parseFloat(e.target.value)})}
                      className="bg-white border-gray-300 text-black"
                      placeholder="500"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700">Duração (horas)</Label>
                    <Input
                      type="number"
                      value={formData.duracao_estimada}
                      onChange={(e) => setFormData({...formData, duracao_estimada: parseFloat(e.target.value)})}
                      className="bg-white border-gray-300 text-black"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-gray-700">Detalhes Adicionais (Opcional)</Label>
                  <Textarea
                    value={formData.detalhes}
                    onChange={(e) => setFormData({...formData, detalhes: e.target.value})}
                    placeholder="Informações extras sobre modelos, durações, etc."
                    className="bg-white border-gray-300 text-black"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2 text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.ativo}
                      onChange={(e) => setFormData({...formData, ativo: e.target.checked})}
                      className="w-5 h-5 text-gold border-gray-300 rounded focus:ring-gold"
                    />
                    <span>Serviço Ativo</span>
                  </label>
                  <label className="flex items-center space-x-2 text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.destaque}
                      onChange={(e) => setFormData({...formData, destaque: e.target.checked})}
                      className="w-5 h-5 text-gold border-gray-300 rounded focus:ring-gold"
                    />
                    <span>Serviço em Destaque</span>
                  </label>
                </div>
                <Button 
                  onClick={handleSubmit} 
                  disabled={submitting}
                  className="w-full bg-gold text-black hover:bg-yellow-600 disabled:opacity-50"
                >
                  {submitting ? 'Salvando...' : (editingServico ? 'Atualizar' : 'Criar')} Serviço
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map(servico => (
            <Card key={servico.id} className="bg-white border-2 border-gray-200 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-gold">{servico.nome}</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleEdit(servico)}
                      className="text-gold hover:text-gold-dark"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleDelete(servico.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-700">{servico.descricao}</p>
                <div className="flex justify-between items-center">
                  <Badge className="bg-gold text-black font-semibold">
                    A partir de R$ {servico.preco_base?.toFixed(2)}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {servico.duracao_estimada}h
                  </span>
                </div>
                <Badge variant={servico.ativo ? "default" : "secondary"} className={servico.ativo ? "bg-green-600 text-white" : ""}>
                  {servico.ativo ? 'Ativo' : 'Inativo'}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
