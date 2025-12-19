import { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Modal } from "react-native";
import { useSession, Ticket, useAuth, Event } from "@lazorkit/hooks";
import { useRouter } from "expo-router";
import QRCode from "react-native-qrcode-svg";
import { useTickets } from "../../context/TicketContext";

// ---------------------------------------------------------
// DATA NORMALIZATION
// In a real app, 'Ticket' would likely contain the event title
// or we'd join tables. For this demo, we use a simple lookup.
// ---------------------------------------------------------
const EVENTS_LOOKUP: Record<string, string> = {
  "1": "Solana Breakpoint 2026",
  "2": "Lazorkit Hackathon Demo Day",
};

export default function MyTicketsScreen() {
  const { logout, user } = useAuth();
  const router = useRouter();
  const { tickets: allTickets } = useTickets();
  const { generateTicketQR, qrData } = useSession();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Filter tickets for the current user
  const tickets = allTickets.filter((t) => t.ownerId === user?.id);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/welcome");
  };

  const handleOpenTicket = async (ticket: Ticket) => {
    setSelectedTicket(ticket);
    await generateTicketQR(ticket.id, ticket.ownerId);
  };

  return (
    <View className="flex-1 bg-neutral-900 pt-12 px-4">
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-3xl font-bold text-white">My Tickets</Text>
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500/10 px-4 py-2 rounded-lg"
        >
          <Text className="text-red-500 font-bold">Logout</Text>
        </TouchableOpacity>
      </View>

      {tickets.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500 text-lg">No tickets yet.</Text>
          <Text
            className="text-indigo-400 mt-2"
            onPress={() => router.push("/(tabs)")}
          >
            Go buy one!
          </Text>
        </View>
      ) : (
        <FlatList
          data={tickets}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => handleOpenTicket(item)}
              className="bg-neutral-800 p-4 rounded-xl mb-4 border border-indigo-500/30"
            >
              <Text className="text-white font-bold text-lg">
                {EVENTS_LOOKUP[item.eventId] || "Unknown Event"}
              </Text>
              <Text className="text-gray-400">Tap to show QR Code</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {/* QR Modal */}
      <Modal visible={!!selectedTicket} animationType="slide" transparent>
        <View className="flex-1 bg-black/90 justify-center items-center p-4">
          <View className="bg-white p-6 rounded-2xl w-full max-w-sm items-center">
            <Text className="text-2xl font-bold mb-4 text-black">
              Scan to Enter
            </Text>

            <View className="items-center justify-center mb-6 p-2 bg-white rounded-lg">
              {qrData ? (
                <QRCode
                  value={qrData}
                  size={250}
                  color="black"
                  backgroundColor="white"
                />
              ) : (
                <Text className="text-gray-500">Generating Secure QR...</Text>
              )}
            </View>

            <Text className="text-gray-500 text-sm text-center mb-6">
              This QR code is signed by your Passkey.
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedTicket(null)}
              className="bg-gray-900 py-3 px-8 rounded-full"
            >
              <Text className="text-white font-bold">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
