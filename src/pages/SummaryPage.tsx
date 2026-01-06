import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Filter, Calendar } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import TransactionItem from "@/components/dashboard/TransactionItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFinanceStore } from "@/store/financeStore";
import { formatCurrency, transactionCategories } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useSearchParams } from "react-router-dom";

const SummaryPage = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "all";
  const [activeTab, setActiveTab] = useState(initialTab);

  const transactions = useFinanceStore((state) => state.transactions);
  const getTotalIncome = useFinanceStore((state) => state.getTotalIncome);
  const getTotalExpenses = useFinanceStore((state) => state.getTotalExpenses);
  const getBalance = useFinanceStore((state) => state.getBalance);
  const removeTransaction = useFinanceStore((state) => state.removeTransaction);

  const filteredTransactions = transactions.filter((t) => {
    if (activeTab === "income") return t.type === "income";
    if (activeTab === "expenses") return t.type === "expense";
    return true;
  });

  // Group by category for summary
  const categoryTotals = transactions.reduce((acc, t) => {
    if (t.type === "expense") {
      acc[t.categoryId] = (acc[t.categoryId] || 0) + t.amount;
    }
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <AppLayout title="Resumo">
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card variant="income">
              <CardContent className="p-3 text-center">
                <TrendingUp className="w-5 h-5 text-income mx-auto mb-1" />
                <p className="text-xs text-income/70">Entradas</p>
                <p className="font-bold text-income text-sm">
                  {formatCurrency(getTotalIncome())}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card variant="expense">
              <CardContent className="p-3 text-center">
                <TrendingDown className="w-5 h-5 text-expense mx-auto mb-1" />
                <p className="text-xs text-expense/70">Saídas</p>
                <p className="font-bold text-expense text-sm">
                  {formatCurrency(getTotalExpenses())}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card variant="primary">
              <CardContent className="p-3 text-center">
                <div className="w-5 h-5 rounded-full bg-primary/20 mx-auto mb-1 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">=</span>
                </div>
                <p className="text-xs text-primary/70">Saldo</p>
                <p className="font-bold text-primary text-sm">
                  {formatCurrency(getBalance())}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Gastos por categoria</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {sortedCategories.map(([categoryId, amount], index) => {
                  const category = transactionCategories.find(
                    (c) => c.id === categoryId
                  );
                  if (!category) return null;
                  const CategoryIcon = category.icon;
                  const percentage = (amount / getTotalExpenses()) * 100;

                  return (
                    <div key={categoryId} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${category.color}20` }}
                          >
                            <CategoryIcon
                              className="w-4 h-4"
                              style={{ color: category.color }}
                            />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {category.label}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {formatCurrency(amount)}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-4">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="income">Entradas</TabsTrigger>
              <TabsTrigger value="expenses">Saídas</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              <div className="space-y-2">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction, index) => (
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
                        Nenhuma transação encontrada
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default SummaryPage;
