import { ReactNode } from "react";

interface MobileContainerProps {
  children: ReactNode;
}

const MobileContainer = ({ children }: MobileContainerProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div
        className="relative flex flex-col overflow-hidden bg-card shadow-mobile"
        style={{
          width: "var(--mobile-width)",
          height: "var(--mobile-height)",
          borderRadius: "var(--mobile-radius)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;
