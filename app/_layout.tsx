import { AuthProvider, useAuth } from "@/lib/auth-context";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const {user, isloadingUser} = useAuth();
  const segments = useSegments();

  useEffect(() => {
    const inAuthGroup = segments[0] === "auth";
    if (!user&& !inAuthGroup && !isloadingUser) {
      router.replace("/auth");
    } else if (user && inAuthGroup && !isloadingUser) {
      router.replace("/");
    }
  }, [user, segments, router]);

  return <>{children}</>;
}


export default function RootLayout() {
  return  ( 
    <GestureHandlerRootView style={{ flex: 1 }}>
    {/* GestureHandlerRootView is used to wrap the entire app to ensure that gesture handling works properly across the app. */}
    {/* This is especially important for components that use gestures, such as swipes or drags, to ensure they function correctly on both Android and iOS. */}
    {/* It is a requirement when using react-native-gesture-handler. */}
    
    <AuthProvider>
      
        <SafeAreaProvider>
        <RouteGuard>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
          </Stack>
        </RouteGuard>
        </SafeAreaProvider>
      
    </AuthProvider>
    </GestureHandlerRootView>
  );
}
