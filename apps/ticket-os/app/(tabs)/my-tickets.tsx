import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal } from 'react-native';
import { useSession, Ticket } from '@lazorkit/hooks';

// Mock Owned Tickets
const MY_TICKETS: Ticket[] = [
  {
    id: 't_1',
    eventId: '1',
    ownerId: 'user_123',
    purchaseDate: '2025-12-01',
    isValid: true
  }
];

export default function MyTicketsScreen() {
    const { generateTicketQR, qrData } = useSession();
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

    const handleOpenTicket = async (ticket: Ticket) => {
        setSelectedTicket(ticket);
        await generateTicketQR(ticket.id, ticket.ownerId);
    };

    return (
        <View className="flex-1 bg-neutral-900 pt-12 px-4">
            <Text className="text-3xl font-bold text-white mb-6">My Tickets</Text>

            <FlatList 
                data={MY_TICKETS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        onPress={() => handleOpenTicket(item)}
                        className="bg-neutral-800 p-4 rounded-xl mb-4 border border-indigo-500/30"
                    >
                        <Text className="text-white font-bold text-lg">Solana Breakpoint 2026</Text>
                        <Text className="text-gray-400">Tap to show QR Code</Text>
                    </TouchableOpacity>
                )}
            />

            {/* QR Modal */}
            <Modal visible={!!selectedTicket} animationType="slide" transparent>
                <View className="flex-1 bg-black/90 justify-center items-center p-4">
                    <View className="bg-white p-6 rounded-2xl w-full max-w-sm items-center">
                        <Text className="text-2xl font-bold mb-4 text-black">Scan to Enter</Text>
                        
                        <View className="w-64 h-64 bg-gray-200 justify-center items-center mb-4">
                             {/* In real app, render actual QRCode component here */}
                             <Text className="text-xs text-center text-gray-500 p-2 break-all">
                                {qrData || "Generating Secure QR..."}
                             </Text>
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
