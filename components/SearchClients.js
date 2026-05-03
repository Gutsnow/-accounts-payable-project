import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function SearchClients({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const handleSearch = (text) => {
    setSearchText(text);
    if (onSearch) onSearch(text);
  };

  return (
    <View style={styles.container}>

      {/* LADO ESQUERDO (MENU) */}
      <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
        <Ionicons name="menu" style={styles.icon} />
      </TouchableOpacity>

      {/* LADO DIREITO (BUSCA) */}
      {searchOpen ? (
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Buscar cliente..."
            value={searchText}
            onChangeText={handleSearch}
            style={styles.input}
            autoFocus
          />

          <TouchableOpacity
            onPress={() => {
              setSearchOpen(false);
              setSearchText("");
              handleSearch("");
            }}
          >
            <Ionicons name="close" size={20} />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => setSearchOpen(true)}>
          <Ionicons name="search" style={styles.icon} />
        </TouchableOpacity>
      )}

      {/* MENU DROPDOWN */}
      {menuOpen && (
        <View style={styles.menu}>
          <Text style={styles.item} onPress={() => router.push("/home")}>Home</Text>
          <Text style={styles.item} onPress={() => router.push("/registerClient")}>Cadastrar</Text>
          <Text style={styles.item}>A receber</Text>
          <Text style={styles.item}>Pagos</Text>
          <Text style={styles.item} onPress={() => router.push("/clientsPage")}>Todos</Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // 🔥 separa esquerda e direita
  },

  icon: {
    color: "black",
    padding: 10,
    backgroundColor: "#e3e3e3",
    borderRadius: 50,
    fontSize: 24,
    elevation: 5,
    width: 50,
    textAlign: "center",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    elevation: 5,
  },

  input: {
    width: 150,
    padding: 5,
  },

  menu: {
    position: "absolute",
    top: 60,
    left: 20,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 10,
    shadowOffset: { height: 4, width: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    zIndex: 10,
  },

  item: {
    padding: 10,
    fontSize: 20,
  },
});