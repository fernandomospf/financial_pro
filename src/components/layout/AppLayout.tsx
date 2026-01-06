import { ReactNode } from "react";
import Header from "@/components/navigation/Header";
import BottomNavigation from "@/components/navigation/BottomNavigation";

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  showHeader?: boolean;
  showNavigation?: boolean;
}

const AppLayout = ({
  children,
  title,
  showHeader = true,
  showNavigation = true,
}: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      {showHeader && <Header title={title} />}
      <main className={`pb-20 ${showHeader ? '' : 'pt-0'}`}>
        <div className="max-w-lg mx-auto px-4 py-4">
          {children}
        </div>
      </main>
      {showNavigation && <BottomNavigation />}
    </div>
  );
};

export default AppLayout;
