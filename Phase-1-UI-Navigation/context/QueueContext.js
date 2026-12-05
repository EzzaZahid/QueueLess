
import React, { createContext, useContext, useState } from "react";

const QueueContext = createContext(null);

export function QueueProvider({ children }) {
  const [activeQueue, setActiveQueue] = useState(null);

  return (
    <QueueContext.Provider
      value={{
        activeQueue,
        setActiveQueue,
      }}
    >
      {children}
    </QueueContext.Provider>
  );
}

export function useQueue() {
  const context = useContext(QueueContext);

  if (!context) {
    throw new Error("useQueue must be used inside QueueProvider");
  }

  return context;
}
