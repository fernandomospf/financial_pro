import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, TrendingUp, TrendingDown, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { transactionCategories } from "@/lib/constants";
import { useFinanceStore } from "@/store/financeStore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const AddTransactionDialog = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!amount || !description || !categoryId) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos para continuar.",
        variant: "destructive",
      });
      return;
    }

    const newTransaction = {
      id: Date.now().toString(),
      userId: "demo",
      type,
      amount: parseFloat(amount),
      description,
      categoryId,
      date: new Date(date).toISOString(),
      createdAt: new Date().toISOString(),
    };

    addTransaction(newTransaction);

    toast({
      title: type === "income" ? "Entrada registrada!" : "Saída registrada!",
      description: `${description} - R$ ${parseFloat(amount).toFixed(2)}`,
    });

    // Reset form
    setAmount("");
    setDescription("");
    setCategoryId("");
    setDate(new Date().toISOString().split("T")[0]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="hero"
          size="icon-lg"
          className="fixed bottom-20 right-4 z-40 rounded-full shadow-glow"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Nova transação</DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-4">
          {/* Type selector */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={type === "income" ? "income" : "outline"}
              size="lg"
              onClick={() => setType("income")}
              className="w-full"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Entrada
            </Button>
            <Button
              variant={type === "expense" ? "expense" : "outline"}
              size="lg"
              onClick={() => setType("expense")}
              className="w-full"
            >
              <TrendingDown className="w-4 h-4 mr-2" />
              Saída
            </Button>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Valor</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                R$
              </span>
              <Input
                type="number"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-12 text-lg font-semibold"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Descrição
            </label>
            <Input
              type="text"
              placeholder="Ex: Supermercado"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Data</label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              icon={<Calendar className="w-4 h-4" />}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Categoria
            </label>
            <div className="grid grid-cols-5 gap-2">
              {transactionCategories.map((category) => {
                const CategoryIcon = category.icon;
                const isSelected = categoryId === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => setCategoryId(category.id)}
                    className={cn(
                      "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200",
                      isSelected
                        ? "bg-primary/10 ring-2 ring-primary"
                        : "hover:bg-muted"
                    )}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <CategoryIcon
                        className="w-4 h-4"
                        style={{ color: category.color }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground truncate w-full text-center">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <Button
            variant={type === "income" ? "income" : "expense"}
            size="lg"
            className="w-full"
            onClick={handleSubmit}
          >
            {type === "income" ? "Registrar entrada" : "Registrar saída"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddTransactionDialog;
