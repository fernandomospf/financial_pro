import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, TrendingDown, Target } from "lucide-react";
import { Link } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import BalanceCard from "@/components/dashboard/BalanceCard";
import TransactionItem from "@/components/dashboard/TransactionItem";
import GoalCard from "@/components/dashboard/GoalCard";
import AddTransactionDialog from "@/components/dashboard/AddTransactionDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceStore } from "@/store/financeStore";

const DashboardPage = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const goals = useFinanceStore((state) => state.goals);
  const getTotalIncome = useFinanceStore((state) => state.getTotalIncome);
  const getTotalExpenses = useFinanceStore((state) => state.getTotalExpenses);
  const getBalance = useFinanceStore((state) => state.getBalance);
  const removeTransaction = useFinanceStore((state) => state.removeTransaction);

  const recentTransactions = transactions.slice(0, 5);
  const activeGoals = goals.slice(0, 2);

  return (
    <AppLayout title="FinançasPro">
      <div className="space-y-6">
        {/* Balance Card */}
        <BalanceCard
          income={getTotalIncome()}
          expenses={getTotalExpenses()}
          balance={getBalance()}
        />

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link to="/summary?tab=income">
              <Card variant="income" className="cursor-pointer hover:shadow-income transition-shadow">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-income/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-income" />
                  </div>
                  <div>
                    <p className="font-semibold text-income text-sm">Entradas</p>
                    <p className="text-xs text-income/70">Ver detalhes</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Link to="/summary?tab=expenses">
              <Card variant="expense" className="cursor-pointer hover:shadow-expense transition-shadow">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-expense/20 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-expense" />
                  </div>
                  <div>
                    <p className="font-semibold text-expense text-sm">Saídas</p>
                    <p className="text-xs text-expense/70">Ver detalhes</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        </div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">
              Últimas transações
            </h2>
            <Link to="/summary">
              <Button variant="ghost" size="sm" className="text-primary">
                Ver todas
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-2">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction, index) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  onDelete={removeTransaction}
                  index={index}
                />
              ))
            ) : (
              <Card variant="flat" className="border border-dashed">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">
                    Nenhuma transação ainda. Adicione sua primeira!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Suas metas</h2>
            <Link to="/goals">
              <Button variant="ghost" size="sm" className="text-primary">
                Ver todas
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {activeGoals.length > 0 ? (
              activeGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))
            ) : (
              <Card variant="flat" className="border border-dashed">
                <CardContent className="p-8 text-center">
                  <Target className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    Crie sua primeira meta financeira
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>
      </div>

      {/* Add Transaction FAB */}
      <AddTransactionDialog />
    </AppLayout>
  );
};

export default DashboardPage;
