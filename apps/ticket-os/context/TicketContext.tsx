import React, { createContext, useContext, useState, ReactNode } from "react";
import { Ticket, Event } from "@lazorkit/hooks";

interface TicketContextType {
  tickets: Ticket[];
  addTicket: (event: Event, ownerId: string) => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
  // ---------------------------------------------------------
  // IN-MEMORY STATE
  // This persistence layer resets when the app is killed.
  // In production, we'd sync this with an indexer or local DB.
  // ---------------------------------------------------------
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const addTicket = (event: Event, ownerId: string) => {
    const newTicket: Ticket = {
      id: `t_${Date.now()}`,
      eventId: event.id,
      ownerId: ownerId,
      purchaseDate: new Date().toISOString(),
      isValid: true,
      // We can extend the Ticket type or just use these fields to render
      // In a real app, you'd probably fetch full Event details by ID,
      // but for this demo, we can just rely on knowing which event it is.
    };

    // For the UI to show title/date, we need to join this with Event data.
    // Since this is a simple demo, let's assume the UI will look up standard events
    // or we store extended metadata. For now, basic adding.
    setTickets((prev) => [...prev, newTicket]);
  };

  return (
    <TicketContext.Provider value={{ tickets, addTicket }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTickets must be used within a TicketProvider");
  }
  return context;
};
