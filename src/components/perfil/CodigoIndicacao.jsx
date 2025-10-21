import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Share2, Copy, Check, Gift, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function CodigoIndicacao({ cliente }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (cliente?.codigo_indicacao) {
      navigator.clipboard.writeText(cliente.codigo_indicacao);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="bg-gradient-to-br from-purple-800/85 to-blue-800/85 backdrop-blur-xl border-2 border-purple-400/40 shadow-2xl h-full">
        <CardHeader className="border-b border-purple-400/20">
          <CardTitle className="text-white flex items-center gap-3 font-bold text-xl">
            <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-2 rounded-lg">
              <Share2 className="w-6 h-6 text-white" />
            </div>
            Código de Indicação
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="bg-purple-950/50 border border-purple-400/30 p-4 rounded-xl">
            <p className="text-gray-200 leading-relaxed flex items-start gap-2">
              <Gift className="w-5 h-5 text-purple-300 mt-0.5 flex-shrink-0" />
              <span>
                Compartilhe seu código e <strong className="text-white">ganhe 10% de desconto</strong> quando seus amigos agendarem!
              </span>
            </p>
          </div>
          
          {cliente?.codigo_indicacao && (
            <>
              <div className="flex gap-3">
                <Input
                  value={cliente.codigo_indicacao}
                  readOnly
                  className="bg-slate-800/60 border-purple-400/40 text-gold font-mono text-xl font-bold text-center tracking-wider h-14 shadow-lg"
                />
                <Button
                  onClick={handleCopy}
                  className="bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-500 hover:to-purple-400 font-bold px-6 shadow-lg hover:scale-105 transition-all h-14"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </Button>
              </div>
              
              {cliente.desconto_disponivel > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.4 }}
                >
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold px-4 py-2.5 text-base shadow-xl flex items-center gap-2 w-full justify-center">
                    <Sparkles className="w-5 h-5" />
                    Você tem {cliente.desconto_disponivel}% de desconto disponível!
                    <Sparkles className="w-5 h-5" />
                  </Badge>
                </motion.div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
