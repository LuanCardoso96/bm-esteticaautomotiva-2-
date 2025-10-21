import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, Edit, Shield, Image as ImageIcon, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const AVATAR_OPTIONS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
];

export default function PerfilInfo({ user, cliente }) {
  const [editing, setEditing] = React.useState(false);
  const [showAvatarDialog, setShowAvatarDialog] = React.useState(false);
  const [lgpdAccepted, setLgpdAccepted] = React.useState(cliente?.lgpd_consentimento || false);
  const [uploadingFoto, setUploadingFoto] = React.useState(false);
  const [formData, setFormData] = React.useState({
    telefone: "",
    endereco: "",
    cidade: "",
    estado: "",
    foto_perfil: ""
  });

  React.useEffect(() => {
    if (cliente) {
      setFormData({
        telefone: cliente.telefone || "",
        endereco: cliente.endereco || "",
        cidade: cliente.cidade || "",
        estado: cliente.estado || "",
        foto_perfil: cliente.foto_perfil || ""
      });
      setLgpdAccepted(cliente.lgpd_consentimento || false);
    }
  }, [cliente]);

  const handleSave = () => {
    if (!lgpdAccepted) {
      alert("Você precisa aceitar os termos da LGPD para continuar.");
      return;
    }
    console.log("Saving profile data:", formData);
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="bg-gradient-to-br from-slate-700/95 to-blue-700/95 backdrop-blur-xl border-2 border-white/30 shadow-2xl h-full">
        <CardHeader className="border-b border-white/10">
          <div className="flex justify-between items-center">
            <CardTitle className="text-white flex items-center gap-3 font-bold text-xl">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-2 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              Informações Pessoais
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => editing ? handleSave() : setEditing(true)}
              className="text-gold hover:text-white hover:bg-gold/20 rounded-full"
            >
              <Edit className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {/* Foto de Perfil */}
        <div className="flex flex-col items-center gap-4 pb-6 border-b-2 border-white/10">
          <div className="relative">
            <div className="w-28 h-28 rounded-full overflow-hidden bg-slate-600/60 border-4 border-gold shadow-2xl">
              {formData.foto_perfil ? (
                <img src={formData.foto_perfil} alt="Perfil" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gold to-yellow-600">
                  <User className="w-14 h-14 text-black" />
                </div>
              )}
            </div>
            {editing && (
              <Button
                size="sm"
                className="absolute -bottom-2 -right-2 rounded-full w-10 h-10 p-0 bg-gradient-to-r from-gold to-yellow-600 text-black hover:from-yellow-600 hover:to-gold shadow-lg"
                onClick={() => setShowAvatarDialog(true)}
              >
                <ImageIcon className="w-5 h-5" />
              </Button>
            )}
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-xl">{user?.full_name}</p>
            <p className="text-gray-300 text-sm mt-1">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-600/60 p-3 rounded-lg border border-white/20">
            <p className="text-sm text-gray-300 font-medium mb-1 flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-gold" />
              Nome:
            </p>
            <p className="text-white font-semibold">{user?.full_name}</p>
          </div>
          <div className="bg-slate-600/60 p-3 rounded-lg border border-white/20">
            <p className="text-sm text-gray-300 font-medium mb-1 flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-gold" />
              Email:
            </p>
            <p className="text-white font-semibold">{user?.email}</p>
          </div>
        </div>
        
        {editing ? (
          <>
            <div>
              <Label className="text-white font-medium mb-2 block">Telefone: *</Label>
              <Input
                value={formData.telefone}
                onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                placeholder="(00) 00000-0000"
                className="bg-slate-600/70 border-white/40 text-white placeholder:text-gray-400 h-12"
              />
            </div>
            <div>
              <Label className="text-white font-medium mb-2 block">Endereço:</Label>
              <Input
                value={formData.endereco}
                onChange={(e) => setFormData({...formData, endereco: e.target.value})}
                className="bg-slate-600/70 border-white/40 text-white placeholder:text-gray-400 h-12"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-white font-medium mb-2 block">Cidade:</Label>
                <Input
                  value={formData.cidade}
                  onChange={(e) => setFormData({...formData, cidade: e.target.value})}
                  className="bg-slate-600/70 border-white/40 text-white placeholder:text-gray-400 h-12"
                />
              </div>
              <div>
                <Label className="text-white font-medium mb-2 block">Estado:</Label>
                <Input
                  value={formData.estado}
                  onChange={(e) => setFormData({...formData, estado: e.target.value})}
                  maxLength={2}
                  placeholder="SP"
                  className="bg-slate-600/70 border-white/40 text-white placeholder:text-gray-400 h-12"
                />
              </div>
            </div>

            {/* LGPD */}
            <Alert className="bg-blue-900/50 border-2 border-blue-400/40 backdrop-blur-xl">
              <Shield className="h-5 w-5 text-blue-300" />
              <AlertDescription className="text-white">
                <div className="flex items-start gap-3 mt-2">
                  <Checkbox
                    checked={lgpdAccepted}
                    onCheckedChange={setLgpdAccepted}
                    className="mt-1 border-blue-400 data-[state=checked]:bg-blue-600"
                  />
                  <div className="text-sm">
                    <p className="font-semibold mb-2 text-blue-100">Consentimento LGPD</p>
                    <p className="text-gray-300 leading-relaxed">
                      Autorizo a NecoCar a coletar, armazenar e processar meus dados pessoais 
                      (nome, email, telefone, endereço e fotos de veículos) para prestação de serviços 
                      de estética automotiva, agendamentos e comunicações relacionadas. 
                      Seus dados estarão protegidos conforme a Lei Geral de Proteção de Dados (LGPD).
                    </p>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          </>
        ) : (
          <>
            <div className="bg-slate-600/60 p-3 rounded-lg border border-white/20">
              <p className="text-sm text-gray-300 font-medium mb-1">Telefone:</p>
              <p className="text-white font-semibold">{cliente?.telefone || "Não informado"}</p>
            </div>
            <div className="bg-slate-600/60 p-3 rounded-lg border border-white/20">
              <p className="text-sm text-gray-300 font-medium mb-1">Endereço:</p>
              <p className="text-white font-semibold">{cliente?.endereco || "Não informado"}</p>
            </div>
            {cliente?.lgpd_consentimento && (
              <div className="flex items-center gap-2 text-sm bg-green-900/30 border border-green-500/30 p-3 rounded-lg">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-green-300 font-medium">Consentimento LGPD aceito</span>
              </div>
            )}
          </>
        )}
      </CardContent>

        {/* Dialog de Avatares */}
        <Dialog open={showAvatarDialog} onOpenChange={setShowAvatarDialog}>
          <DialogContent className="bg-gradient-to-br from-slate-900 to-blue-900 text-white border-2 border-gold">
            <DialogHeader>
              <DialogTitle className="text-gold text-2xl font-bold">Escolha sua Foto de Perfil</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <Label className="text-white font-semibold mb-4 block">Avatares Disponíveis</Label>
                <div className="grid grid-cols-4 gap-4">
                  {AVATAR_OPTIONS.map((avatar, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setFormData({ ...formData, foto_perfil: avatar });
                        setShowAvatarDialog(false);
                      }}
                      className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30 hover:border-gold transition-all shadow-lg"
                    >
                      <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-full" />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-white font-semibold mb-3 block">Ou Envie sua Própria Foto</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      console.log("File selected:", file);
                      setShowAvatarDialog(false);
                    }
                  }}
                  disabled={uploadingFoto}
                  className="bg-slate-700/60 border-white/30 text-white"
                />
                {uploadingFoto && (
                  <p className="text-sm text-gray-300 mt-2">Enviando foto...</p>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </Card>
    </motion.div>
  );
}
