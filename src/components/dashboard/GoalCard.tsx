import { motion } from "framer-motion";
import { Target, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Goal } from "@/types/finance";
import { formatCurrency } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface GoalCardProps {
  goal: Goal;
  onClick?: () => void;
}

const GoalCard = ({ goal, onClick }: GoalCardProps) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.currentAmount;
  const daysLeft = Math.ceil(
    (new Date(goal.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        variant="interactive"
        className="cursor-pointer"
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{goal.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {daysLeft > 0 ? `${daysLeft} dias restantes` : "Meta encerrada"}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {formatCurrency(goal.currentAmount)}
              </span>
              <span className="font-semibold text-foreground">
                {formatCurrency(goal.targetAmount)}
              </span>
            </div>
            <Progress
              value={progress}
              className="h-2"
            />
            <p className="text-xs text-muted-foreground">
              Faltam {formatCurrency(remaining)} para alcançar sua meta
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default GoalCard;
