import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Target, Calendar, ChevronRight, Trash2 } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
import { useFinanceStore } from "@/store/financeStore";
import { formatCurrency, goalPeriods } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

const GoalsPage = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [period, setPeriod] = useState<string>("trimestral");
  const [customEndDate, setCustomEndDate] = useState("");

  const goals = useFinanceStore((state) => state.goals);
  const addGoal = useFinanceStore((state) => state.addGoal);
  const removeGoal = useFinanceStore((state) => state.removeGoal);
  const { toast } = useToast();

  const handleAddGoal = () => {
    if (!title || !targetAmount) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha título e valor da meta.",
        variant: "destructive",
      });
      return;
    }

    const selectedPeriod = goalPeriods.find((p) => p.id === period);
    const startDate = new Date();
    let endDate = new Date();

    if (period === "personalizado" && customEndDate) {
      endDate = new Date(customEndDate);
    } else if (selectedPeriod) {
      endDate.setMonth(endDate.getMonth() + selectedPeriod.months);
    }

    const newGoal = {
      id: Date.now().toString(),
      userId: "demo",
      title,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      period: period as any,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      createdAt: new Date().toISOString(),
    };

    addGoal(newGoal);

    toast({
      title: "Meta criada!",
      description: `${title} - ${formatCurrency(parseFloat(targetAmount))}`,
    });

    setTitle("");
    setTargetAmount("");
    setPeriod("trimestral");
    setCustomEndDate("");
    setOpen(false);
  };

  return (
    <AppLayout title="Metas">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-foreground">Suas metas</h2>
            <p className="text-sm text-muted-foreground">
              {goals.length} meta{goals.length !== 1 ? "s" : ""} ativa
              {goals.length !== 1 ? "s" : ""}
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="hero" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Nova meta
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar nova meta</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Título da meta
                  </label>
                  <Input
                    placeholder="Ex: Fundo de emergência"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Valor objetivo
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                      R$
                    </span>
                    <Input
                      type="number"
                      placeholder="0,00"
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                      className="pl-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Período
                  </label>
                  <Select value={period} onValueChange={setPeriod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o período" />
                    </SelectTrigger>
                    <SelectContent>
                      {goalPeriods.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {period === "personalizado" && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Data final
                    </label>
                    <Input
                      type="date"
                      value={customEndDate}
                      onChange={(e) => setCustomEndDate(e.target.value)}
                      icon={<Calendar className="w-4 h-4" />}
                    />
                  </div>
                )}

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={handleAddGoal}
                >
                  Criar meta
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Goals List */}
        <div className="space-y-4">
          {goals.length > 0 ? (
            goals.map((goal, index) => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              const remaining = goal.targetAmount - goal.currentAmount;
              const daysLeft = Math.ceil(
                (new Date(goal.endDate).getTime() - Date.now()) /
                  (1000 * 60 * 60 * 24)
              );

              return (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Target className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-foreground">
                              {goal.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {daysLeft > 0
                                ? `${daysLeft} dias restantes`
                                : "Meta encerrada"}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeGoal(goal.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold text-primary">
                              {formatCurrency(goal.currentAmount)}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              de {formatCurrency(goal.targetAmount)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-foreground">
                              {progress.toFixed(0)}%
                            </p>
                            <p className="text-xs text-muted-foreground">
                              concluído
                            </p>
                          </div>
                        </div>

                        <Progress value={progress} className="h-3" />

                        <p className="text-sm text-muted-foreground">
                          Faltam{" "}
                          <span className="font-semibold text-foreground">
                            {formatCurrency(remaining)}
                          </span>{" "}
                          para alcançar sua meta
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <Card variant="flat" className="border border-dashed">
              <CardContent className="p-10 text-center">
                <Target className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">
                  Nenhuma meta ainda
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Crie sua primeira meta financeira e comece a economizar
                </p>
                <Button variant="soft" onClick={() => setOpen(true)}>
                  <Plus className="w-4 h-4 mr-1" />
                  Criar primeira meta
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default GoalsPage;
