import { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-neutral-black-elbrus flex flex-col items-center">
      <div>{children}</div>
    </div>
  );
};
