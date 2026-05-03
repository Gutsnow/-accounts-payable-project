import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import { useLocalSearchParams,router } from "expo-router";


// =====================
// HELPERS
// =====================
const getStatusColor = (status) => {
  switch (status) {
    case "PAGO":
      return "#4CAF50";
    case "PENDENTE":
      return "#FF4D4D";
    case "INATIVO":
      return "#999";
    default:
      return "#999";
  }
};

const formatarData = (data) => {
  const d = new Date(data);
  return d.toLocaleDateString("pt-BR");
};

const ordenarClientes = (lista) => {
  return [...lista].sort(
    (a, b) =>
      new Date(a.dataDeVencimento) - new Date(b.dataDeVencimento)
  );
};

// =====================
// COMPONENTE PRINCIPAL
// =====================
export default function ClientsPage() {
  const { tipo } = useLocalSearchParams(); // 🔥 recebe o filtro da rota

  const [clientes, setClientes] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filtro, setFiltro] = useState("");

  // =====================
  // BUSCAR DADOS
  // =====================
  async function getData() {
    try {
      const response = await fetch("http://192.168.0.118:8080/client/all");

      if (!response.ok) throw new Error("Erro ao buscar dados");

      const data = await response.json();
      setClientes(data);

    } catch (error) {
      Alert.alert("Erro", error.message);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  // =====================
  // PAGAR
  // =====================
  const pagarCliente = async (item) => {
    try {
      await fetch(`http://192.168.0.118:8080/client/pay/${item.id}`, {
        method: "PUT",
      });

      setClientes((prev) =>
        prev.map((c) =>
          c.id === item.id ? { ...c, status: "PAGO" } : c
        )
      );

      await getData(); // 🔥 ESSENCIAL

    } catch (error) {
      Alert.alert("Erro", error.message);
    }
  };

  // =====================
  // ESTORNAR
  // =====================
  const estornarPagamento = async (item) => {
    try {
      await fetch(`http://192.168.0.118:8080/client/refund/${item.id}`, {
        method: "PUT",
      });

      setClientes((prev) =>
        prev.map((c) =>
          c.id === item.id ? { ...c, status: "PENDENTE" } : c
        )
      );

      await getData(); // 🔥 ESSENCIAL

    } catch (error) {
      Alert.alert("Erro", error.message);
    }
  };

  const onEdit = (item) => {
    console.log("Editar:", item.nome);
  };

  // =====================
  // FILTROS
  // =====================
  const dadosOrdenados = ordenarClientes(clientes);

  // 🔥 filtro por status (tela)
  const clientesPorStatus =
    tipo === "PAGO"
      ? dadosOrdenados.filter((c) => c.status === "PAGO")
      : tipo === "PENDENTE"
      ? dadosOrdenados.filter((c) => c.status === "PENDENTE")
      : dadosOrdenados;

  // 🔥 filtro por nome
  const clientesFiltrados = clientesPorStatus.filter((c) =>
    c.nome.toLowerCase().includes(filtro.toLowerCase())
  );


  const editItem = (item) => {
  router.push({
  pathname: "/altClient",
  params: { id: item.id },
});
};
  // =====================
  // RENDER ITEM
  // =====================
  const renderItem = ({ item }) => {
    const color = getStatusColor(item.status);

    return (
      <View style={styles.container}>
        <View style={[styles.statusDot, { backgroundColor: color }]} />

        <View style={styles.infoContainer}>
          <Text style={styles.nome}>{item.nome}</Text>

          <Text style={styles.data}>
            Vencimento: {formatarData(item.dataDeVencimento)}
          </Text>

          <Text style={styles.data}>
            Valor: {Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(item.valorApagar)}
          </Text>

          <Text style={styles.data}>Plano: {item.plano}</Text>

          <View style={styles.actions}>
            {item.status === "PENDENTE" && (
              <TouchableOpacity
                style={styles.payButton}
                onPress={() => pagarCliente(item)}
              >
                <Text style={styles.buttonText}>Pagar</Text>
              </TouchableOpacity>
            )}

            {item.status === "PAGO" && (
              <TouchableOpacity
                style={styles.refundButton}
                onPress={() => estornarPagamento(item)}
              >
                <Text style={styles.buttonText}>Estornar</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => (editItem(item))}>
              <Ionicons name="create-outline" size={22} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  // =====================
  // TÍTULO DINÂMICO
  // =====================
  const titulo =
    tipo === "PAGO"
      ? "CLIENTES PAGOS"
      : tipo === "PENDENTE"
      ? "CLIENTES PENDENTES"
      : "TODOS OS CLIENTES";

  // =====================
  // RENDER
  // =====================
  return (
    <View style={{ flex: 1 }}>
      <Header />

      <View style={styles.actionsRow}>
        <TouchableOpacity
          onPress={() => {
            setSearchOpen(!searchOpen);
            if (searchOpen) setFiltro("");
          }}
        >
          <Ionicons name="search" style={styles.icon} />
        </TouchableOpacity>
      </View>

      {searchOpen && (
        <TextInput
          placeholder="Buscar cliente..."
          value={filtro}
          onChangeText={setFiltro}
          style={styles.input}
        />
      )}

      <Text style={styles.title}>{titulo}</Text>

      <FlatList
        data={clientesFiltrados}
        keyExtractor={(item, index) =>
          item.id?.toString() || index.toString()
        }
        renderItem={renderItem}
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}

// =====================
// ESTILOS
// =====================
const styles = StyleSheet.create({
  actionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    marginTop: 5,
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

  input: {
    margin: 10,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
  },

  container: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
    marginTop: 60,
  },

  infoContainer: {
    flex: 1,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },

  data: {
    fontSize: 14,
    color: "#666",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    alignItems: "center",
  },

  payButton: {
    backgroundColor: "#3e3f3f",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  refundButton: {
    backgroundColor: "#FF9800",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },
});