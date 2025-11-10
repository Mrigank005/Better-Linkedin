import { useState, useCallback } from 'react';

export const useTabs = <T extends string = string>(defaultTab: T) => {
  const [activeTab, setActiveTab] = useState<T>(defaultTab);

  const handleTabChange = useCallback((tab: T | string) => {
    setActiveTab(tab as T);
  }, []);

  return {
    activeTab,
    setActiveTab: handleTabChange,
    isActive: (tab: T | string) => activeTab === tab,
  };
};
