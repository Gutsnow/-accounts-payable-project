import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons'
import { useState } from "react";
import { router } from "expo-router";

export default function Header(){
  const [open, setOpen] = useState(false);

  return(
    <View style={styles.container}>
      
      <TouchableOpacity onPress={() => setOpen(!open)}>
        <Ionicons name="menu" style={styles.icon} />
      </TouchableOpacity>

      {open && (
        <View style={styles.menu}>
          <Text style={styles.item} onPress={() => router.push('/home')}>Home</Text>
          <Text style={styles.item} onPress={() => router.push('/registerClient')}>Cadastrar</Text>
          <Text style={styles.item} onPress={() => router.push('/clientsPage?tipo=PENDENTE')}>A receber</Text>
          <Text style={styles.item} onPress={() => router.push('/clientsPage?tipo=PAGO')}>Pagos</Text>
          <Text style={styles.item} onPress={() => router.push('/clientsPage')}>Todos</Text>
        </View>
      )}

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    
    paddingHorizontal: 20,
    
  },

  icon: {
    color: "black",
    padding: 10,
    backgroundColor: "#e3e3e3",
    borderRadius: 50,
    fontSize: 24,
    elevation: 5,
    width: 50,
    textAlign: "center"
  },

  menu: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 10,
    shadowOffset: {height: 4,width : 4},
    shadowOpacity: 0.2,
    shadowRadius: 8,
    zIndex : 10
  },

  item: {
    padding: 10,
    fontSize: 20
  }
});