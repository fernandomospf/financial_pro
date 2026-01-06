import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BalanceCardProps {
  income: number;
  expenses: number;
  balance: number;
}

const BalanceCard = ({ income, expenses, balance }: BalanceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="gradient-hero border-0 overflow-hidden">
        <CardContent className="p-5">
          {/* Balance */}
          <div className="mb-6">
            <p className="text-primary-foreground/70 text-sm font-medium mb-1">
              Saldo atual
            </p>
            <h2 className="text-3xl font-bold text-primary-foreground">
              {formatCurrency(balance)}
            </h2>
          </div>

          {/* Income & Expenses */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-income/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-income-foreground" />
              </div>
              <div>
                <p className="text-primary-foreground/70 text-xs">Entradas</p>
                <p className="text-primary-foreground font-bold">
                  {formatCurrency(income)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-expense/20 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-expense-foreground" />
              </div>
              <div>
                <p className="text-primary-foreground/70 text-xs">Saídas</p>
                <p className="text-primary-foreground font-bold">
                  {formatCurrency(expenses)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default BalanceCard;
