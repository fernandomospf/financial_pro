import { Bell, ChevronDown, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showNotifications?: boolean;
  showProfile?: boolean;
}

const Header = ({
  title = "FinançasPro",
  showBack = false,
  showNotifications = true,
  showProfile = true,
}: HeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          {showProfile && (
            <button className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </button>
          )}
          <div>
            <h1 className="text-lg font-bold text-foreground">{title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showNotifications && (
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-expense rounded-full" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
