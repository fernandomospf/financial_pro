import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Transaction } from "@/types/finance";
import { transactionCategories, formatCurrency, formatShortDate } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TransactionItemProps {
  transaction: Transaction;
  onDelete?: (id: string) => void;
  index?: number;
}

const TransactionItem = ({ transaction, onDelete, index = 0 }: TransactionItemProps) => {
  const category = transactionCategories.find((c) => c.id === transaction.categoryId);
  const Icon = category?.icon || TrendingUp;
  const isIncome = transaction.type === "income";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card variant="flat" className="border hover:border-primary/20 transition-colors">
        <CardContent className="p-3">
          <div className="flex items-center gap-3">
            {/* Category Icon */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${category?.color}15` }}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: category?.color }}
              />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm truncate">
                {transaction.description}
              </p>
              <p className="text-xs text-muted-foreground">
                {category?.label} • {formatShortDate(transaction.date)}
              </p>
            </div>

            {/* Amount */}
            <div className="text-right flex-shrink-0">
              <p
                className={cn(
                  "font-bold text-sm",
                  isIncome ? "text-income" : "text-expense"
                )}
              >
                {isIncome ? "+" : "-"} {formatCurrency(transaction.amount)}
              </p>
            </div>

            {/* Delete button */}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-destructive flex-shrink-0"
                onClick={() => onDelete(transaction.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TransactionItem;
