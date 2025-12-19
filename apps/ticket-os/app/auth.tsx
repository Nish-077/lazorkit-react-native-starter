import { Redirect } from "expo-router";
import { View, ActivityIndicator } from "react-native";

export default function AuthRoute() {
  // This route exists to handle the deep link callback from the wallet adapter.
  // The SDK listener will capture the parameters. We just need to ensure
  // the app doesn't show a 404 "Unmatched Route".
  // Note: The logic in app/index.tsx or useAuth will handle the actual redirection
  // based on authentication state change.
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
      }}
    >
      <ActivityIndicator size="large" color="#4F46E5" />
      <Redirect href="/(tabs)" />
    </View>
  );
}
