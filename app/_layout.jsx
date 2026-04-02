  function RootLayoutNav() {
  const router = useRouter();

  const { token, checkAuth, isLoading } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!isLoading) {

      // ✅ Delay navigation (CRITICAL FIX 🔥)
      setTimeout(() => {
        if (!token) {
          router.replace('/auth/login');
        } else {
          router.replace('/(tabs)');
        }
      }, 0);

    }
  }, [token, isLoading]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#FFFFFF',
        }}
      >
        <ActivityIndicator size='large' color='#3B82F6' />
      </View>
    );
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {!token ? (
          <>
            <Stack.Screen name='auth/login' />
            <Stack.Screen name='auth/signup' />
            <Stack.Screen name='auth/forgot-password' />
            <Stack.Screen name='auth/verify-otp' />
          </>
        ) : (
          <>
            <Stack.Screen name='(tabs)' />
            <Stack.Screen name='modal' options={{ presentation: 'modal' }} />
          </>
        )}
      </Stack>

      <StatusBar style='light' />
    </ThemeProvider>
  );
}
