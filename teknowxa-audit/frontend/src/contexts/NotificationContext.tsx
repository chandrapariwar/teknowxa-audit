import React, { createContext, useContext, useState, ReactNode } from 'react';

interface NotificationContextType {
  sendNotification: (message: string, type: string) => void;
  resetPasswordNotif: (email: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const sendNotification = (message: string, type: string) => {
    console.log(`Notification: ${type} - ${message}`);
  };

  const resetPasswordNotif = (email: string) => {
    console.log(`Password reset requested for: ${email}`);
  };

  return (
    <NotificationContext.Provider value={{ sendNotification, resetPasswordNotif }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within NotificationProvider');
  return context;
};