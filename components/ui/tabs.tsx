"use client";

import React, { useState, createContext, useContext } from "react";


interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

export function TabsContents({ value, children, className = "" }: { value: string; children: React.ReactNode; className?: string }) {
  const { activeTab } = useTabs();
  if (activeTab !== value) return null;
  return <div className={`mt-4 ${className}`}>{children}</div>;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within a <Tabs /> provider");
  }
  return context;
}

// 1. Root Container
export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value,
  onValueChange,
  children,
  className = "",
  ...props
}) => {
  const [selectedTab, setSelectedTab] = useState(defaultValue);

  const activeTab = value !== undefined ? value : selectedTab;

  const setActiveTab = (newValue: string) => {
    if (value === undefined) {
      setSelectedTab(newValue);
    }
    onValueChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={`w-full ${className}`} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

// 2. Tab List (Header Navigation)
export const TabsList: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      role="tablist"
      className={`inline-flex items-center justify-start rounded-lg bg-surface-muted p-1 text-muted-foreground border border-border/50 ${className}`}
      {...props}>
      {children}
    </div>
  );
};

// 3. Individual Tab Trigger Button
export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  children,
  className = "",
  ...props
}) => {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === value;

  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={() => setActiveTab(value)}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isActive
          ? "bg-surface text-foreground shadow-sm font-semibold border border-border/30"
          : "hover:text-foreground hover:bg-surface/50"
      } ${className}`}
      {...props}>
      {children}
    </button>
  );
};

// 4. Tab Content Panel
export interface TabsContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  children,
  className = "",
  ...props
}) => {
  const { activeTab } = useTabs();

  if (activeTab !== value) return null;

  return (
    <div
      role="tabpanel"
      className={`mt-4 focus-visible:outline-none ${className}`}
      {...props}>
      {children}
    </div>
  );
};