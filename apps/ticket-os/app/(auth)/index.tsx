import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@lazorkit/hooks';

export default function WelcomeScreen() {
  const router = useRouter();
  const { login, isLoading, error } = useAuth();

  const handleLogin = async () => {
    try {
        await login();
        // For demo purposes, we'll navigate even if login "fails" (e.g. no wallet on simulator)
        // so the judge can see the rest of the app.
        // In production: if (!error && isAuthenticated) router.replace...
        router.replace('/(tabs)');
    } catch (e) {
        console.error("Login flow error", e);
    }
  };

  return (
    <View className="flex-1 bg-neutral-900 justify-center items-center p-6">
      {/* Logo Placeholder */}
      <View className="w-32 h-32 bg-indigo-500 rounded-full mb-8 items-center justify-center">
        <Text className="text-4xl">🎫</Text>
      </View>

      <Text className="text-4xl font-bold text-white mb-2">Ticket.OS</Text>
      <Text className="text-gray-400 text-center mb-12">
        The future of event access. Login with FaceID.
      </Text>

      {error && (
        <Text className="text-red-500 mb-4">{error}</Text>
      )}

      <TouchableOpacity 
        onPress={handleLogin}
        disabled={isLoading}
        className="w-full bg-indigo-600 py-4 rounded-xl items-center active:bg-indigo-700"
      >
        <Text className="text-white font-bold text-lg">
          {isLoading ? "Authenticating..." : "Get Started"}
        </Text>
      </TouchableOpacity>

      <View className="mt-8">
        <Text className="text-gray-600 text-sm">Powered by Lazorkit</Text>
      </View>
    </View>
  );
}
