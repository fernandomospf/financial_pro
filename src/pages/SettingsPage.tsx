import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Shield,
  Palette,
  HelpCircle,
  LogOut,
  ChevronRight,
  Wallet,
  Mail,
  AlertTriangle,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const SettingsPage = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [appNotifications, setAppNotifications] = useState(true);
  const [spendingAlerts, setSpendingAlerts] = useState(true);
  const [weeklyLimit, setWeeklyLimit] = useState("500");
  const [monthlyLimit, setMonthlyLimit] = useState("3000");
  const [limitDialogOpen, setLimitDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Saindo...",
      description: "Você foi desconectado com sucesso.",
    });
    navigate("/login");
  };

  const handleSaveLimits = () => {
    toast({
      title: "Limites salvos!",
      description: "Seus alertas de gastos foram configurados.",
    });
    setLimitDialogOpen(false);
  };

  const handleExportPDF = () => {
    toast({
      title: "Exportando relatório",
      description: "O download do PDF começará em instantes.",
    });
  };

  const settingsSections = [
    {
      title: "Conta",
      items: [
        {
          icon: User,
          label: "Perfil",
          description: "Editar informações pessoais",
          action: () => toast({ title: "Em breve!", description: "Página de perfil será implementada." }),
        },
        {
          icon: Shield,
          label: "Segurança",
          description: "Senha e autenticação",
          action: () => toast({ title: "Em breve!", description: "Configurações de segurança." }),
        },
      ],
    },
    {
      title: "Notificações",
      items: [
        {
          icon: Bell,
          label: "Notificações do app",
          description: "Receber alertas no aplicativo",
          toggle: true,
          checked: appNotifications,
          onToggle: setAppNotifications,
        },
        {
          icon: Mail,
          label: "Notificações por email",
          description: "Receber alertas por email",
          toggle: true,
          checked: emailNotifications,
          onToggle: setEmailNotifications,
        },
      ],
    },
    {
      title: "Alertas de gastos",
      items: [
        {
          icon: AlertTriangle,
          label: "Alertas ativos",
          description: "Avisar quando ultrapassar limites",
          toggle: true,
          checked: spendingAlerts,
          onToggle: setSpendingAlerts,
        },
        {
          icon: Wallet,
          label: "Configurar limites",
          description: `Semanal: R$ ${weeklyLimit} • Mensal: R$ ${monthlyLimit}`,
          action: () => setLimitDialogOpen(true),
        },
      ],
    },
    {
      title: "Exportação",
      items: [
        {
          icon: FileText,
          label: "Exportar para PDF",
          description: "Baixar relatório financeiro",
          action: handleExportPDF,
        },
      ],
    },
  ];

  return (
    <AppLayout title="Configurações">
      <div className="space-y-6">
        {/* User Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="gradient-hero border-0">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <User className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-primary-foreground">
                    João Silva
                  </h2>
                  <p className="text-primary-foreground/70 text-sm">
                    joao@email.com
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
          >
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              {section.title}
            </h3>
            <Card>
              <CardContent className="p-0 divide-y divide-border">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={itemIndex}
                      className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={item.toggle ? undefined : item.action}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {item.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      {item.toggle ? (
                        <Switch
                          checked={item.checked}
                          onCheckedChange={item.onToggle}
                        />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="w-full border-destructive/30 text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sair da conta
          </Button>
        </motion.div>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground">
          FinançasPro v1.0.0
        </p>
      </div>

      {/* Spending Limits Dialog */}
      <Dialog open={limitDialogOpen} onOpenChange={setLimitDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configurar limites de gastos</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Limite semanal
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  R$
                </span>
                <Input
                  type="number"
                  value={weeklyLimit}
                  onChange={(e) => setWeeklyLimit(e.target.value)}
                  className="pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Limite mensal
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  R$
                </span>
                <Input
                  type="number"
                  value={monthlyLimit}
                  onChange={(e) => setMonthlyLimit(e.target.value)}
                  className="pl-12"
                />
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Você receberá um alerta quando seus gastos ultrapassarem estes valores.
            </p>

            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={handleSaveLimits}
            >
              Salvar limites
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default SettingsPage;
