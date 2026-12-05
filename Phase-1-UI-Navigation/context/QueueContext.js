
import React, { createContext, useContext, useState } from "react";

const QueueContext = createContext(null);

export function QueueProvider({ children }) {
  const [activeQueue, setActiveQueue] = useState(null);
  const [queueHistory, setQueueHistory] = useState([]);

  const addQueueToHistory = (queue) => {
    setQueueHistory((previousHistory) => [queue, ...previousHistory]);
  };

  return (
    <QueueContext.Provider
      value={{
        activeQueue,
        setActiveQueue,
        queueHistory,
        addQueueToHistory,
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
