import { Stack } from "expo-router";

export default function RootLayout() {
  return (<Stack>
    <Stack.Screen name="index" />
    <Stack.Screen name="aluno"
      options={{
        title: 'Tela do aluno',
        headerTintColor: '#f58e08'

      }} />
    <Stack.Screen name="professor" />
  </Stack>
  );
}
