import flor from "@/assets/flor.avif";
import { Link } from 'expo-router';
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [nome, setNome] = useState<string>("");

  return (
    <View style={styles.container}>

      <Link href="/aluno">
        <Text>Clique aqui para ir até Aluno</Text>
      </Link>
 
       <Link href="/professor">
        <Text>Clique aqui para ir até Professor</Text>
      </Link>

      <TextInput 
        style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8
        }}
        onChangeText={setNome} // o que acontece quando o valor é atualizado
        value={nome} // valor associado ao TextInput
      />

      <Pressable
        onLongPress={() => { alert("Segurou o botão") }}
        delayLongPress={5500}
        style={{
          backgroundColor: "#001fe8",
          width: "40%",
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 10,
          paddingRight: 10,
          borderRadius: 8
        }}
      >
        <Text style={{ 
          color: "#fff", alignContent: "center",
          textAlign: "center"
         }}>Clique aqui</Text>
      </Pressable>

      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Text> Este é um exemplo de texto </Text>

      <View>
        <Image
          style={{
            width: 200,
            height: 200
          }}
          source={{
            uri: 'https://images.unsplash.com/photo-1778132950295-e544f63940cd?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
          }}
        />

        <Image
          style={{
            width: 200,
            height: 200,
            borderRadius: 10
          }}
          source={flor}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});