import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useGasless, Event } from '@lazorkit/hooks';

// Mock Data
const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Solana Breakpoint 2026',
    date: 'Sep 20-22, 2026',
    location: 'Singapore',
    price: 5, // USDC
  },
  {
    id: '2',
    title: 'Lazorkit Hackathon Demo Day',
    date: 'Dec 15, 2025',
    location: 'Sands Expo',
    price: 0,
  }
];

export default function EventsScreen() {
  const { executeBuyTicket, isLoading, success: purchaseSuccess } = useGasless();
  
  // Dummy user key for demo
  const userPublicKey = "DummyUserParams"; 

  const handleBuy = async (event: Event) => {
    // Alert or confirmation in real app
    await executeBuyTicket(userPublicKey, event.price);
  };

  return (
    <View className="flex-1 bg-neutral-900 pt-12 px-4">
      <Text className="text-3xl font-bold text-white mb-6">Explore Events</Text>

      {purchaseSuccess && (
        <View className="bg-green-500/20 border border-green-500 p-4 rounded-lg mb-4">
            <Text className="text-green-400 font-bold text-center">Ticket Purchased Successfully!</Text>
        </View>
      )}

      <FlatList 
        data={EVENTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View className="bg-neutral-800 rounded-2xl mb-6 overflow-hidden">
            <View className="h-40 bg-indigo-900 items-center justify-center">
                <Text className="text-4xl">🎆</Text>
            </View>
            <View className="p-4">
              <Text className="text-xl font-bold text-white">{item.title}</Text>
              <Text className="text-gray-400 mt-1">{item.date} • {item.location}</Text>
              
              <View className="flex-row justify-between items-center mt-4">
                <Text className="text-indigo-400 font-bold text-lg">{item.price === 0 ? "Free" : `$${item.price} USDC`}</Text>
                
                <TouchableOpacity 
                    onPress={() => handleBuy(item)}
                    disabled={isLoading}
                    className="bg-white px-6 py-2 rounded-full active:bg-gray-200"
                >
                  <Text className="font-bold text-black">
                    {isLoading ? "Processing..." : "Buy Ticket"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}
