import { useState } from "react";
import { View, Text, FlatList, Pressable, Alert } from "react-native";
import { useGasless, Event, useAuth } from "@lazorkit/hooks";
import { useTickets } from "../../context/TicketContext";

// ---------------------------------------------------------
// MOCK DATA
// In a real application, these events would be fetched
// from your backend API or directly from the Solana blockchain.
// ---------------------------------------------------------
const EVENTS: Event[] = [
  {
    id: "1",
    title: "Solana Breakpoint 2026",
    date: "Sep 20-22, 2026",
    location: "Singapore",
    price: 5, // USDC
  },
  {
    id: "2",
    title: "Lazorkit Hackathon Demo Day",
    date: "Dec 15, 2025",
    location: "Sands Expo",
    price: 0,
  },
];

export default function EventsScreen() {
  const {
    executeBuyTicket,
    isLoading: isTxLoading,
    success: purchaseSuccess,
  } = useGasless();
  const { user } = useAuth();
  const { addTicket, tickets } = useTickets();
  const [processingEventId, setProcessingEventId] = useState<string | null>(
    null
  );

  const handleBuy = async (event: Event) => {
    // ---------------------------------------------------------
    // PRODUCTION NOTE
    // In a real app, you would likely show a confirmation modal
    // detailing the sponsorship before the user commits.
    // ---------------------------------------------------------
    if (user?.publicKey) {
      setProcessingEventId(event.id);
      const result = await executeBuyTicket(user.publicKey, event.price);
      if (result.success) {
        addTicket(event, user.id);
        Alert.alert(
          "🎟️ Purchase Successful!",
          `You bought ${event.title} for ${
            event.price === 0 ? "Free" : `$${event.price} USDC`
          }.\n\nGas Fee: 0.000 SOL (Free) ✅\nSponsored by Ticket.OS Paymaster`,
          [{ text: "OK" }]
        );
      }
      setProcessingEventId(null);
    }
  };

  const isPurchasing = (id: string) => isTxLoading && processingEventId === id;
  const isOwned = (id: string) =>
    tickets.some((t) => t.eventId === id && t.ownerId === user?.id);

  return (
    <View className="flex-1 bg-neutral-900 pt-12 px-4">
      <Text className="text-3xl font-bold text-white mb-6">Explore Events</Text>

      {purchaseSuccess && (
        <View className="bg-green-500/20 border border-green-500 p-4 rounded-lg mb-4">
          <Text className="text-green-400 font-bold text-center">
            Ticket Purchased Successfully!
          </Text>
        </View>
      )}

      <FlatList
        data={EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const owned = isOwned(item.id);
          const processing = isPurchasing(item.id);

          return (
            <View className="bg-neutral-800 rounded-2xl mb-6 overflow-hidden">
              <View className="h-40 bg-indigo-900 items-center justify-center">
                <Text className="text-4xl">🎆</Text>
              </View>
              <View className="p-4">
                <Text className="text-xl font-bold text-white">
                  {item.title}
                </Text>
                <Text className="text-gray-400 mt-1">
                  {item.date} • {item.location}
                </Text>

                <View className="flex-row justify-between items-center mt-4">
                  <Text className="text-indigo-400 font-bold text-lg">
                    {item.price === 0 ? "Free" : `$${item.price} USDC`}
                  </Text>

                  <Pressable
                    onPress={() => handleBuy(item)}
                    disabled={processing || owned || isTxLoading}
                    className={`px-6 py-2 rounded-full ${
                      owned ? "bg-green-500" : "bg-white"
                    } ${processing ? "opacity-80" : ""}`}
                  >
                    <Text
                      className={`font-bold ${
                        owned ? "text-white" : "text-black"
                      }`}
                    >
                      {owned
                        ? "Owned ✅"
                        : processing
                        ? "Processing..."
                        : "Buy Ticket"}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}
