import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import Header from "@/components/Header";
import { PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

// =====================
// HELPERS
// =====================
const formatCurrency = (value) =>
  Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

// 🔥 CORREÇÃO DE DATA (SEM BUG)
const isMesAtual = (data) => {
  const hoje = new Date();
  const [ano, mes] = data.split("-");

  return (
    Number(mes) - 1 === hoje.getMonth() &&
    Number(ano) === hoje.getFullYear()
  );
};

// =====================
// COMPONENTE
// =====================
export default function Home() {
  const [clientes, setClientes] = useState([]);

  async function getData() {
    try {
      const response = await fetch("http://192.168.0.118:8080/client/all");
      const data = await response.json();
      setClientes(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  // =====================
  // MÉTRICAS
  // =====================
  const clientesMes = clientes.filter((c) =>
    isMesAtual(c.dataDeVencimento)
  );

  const totalReceber = clientesMes
    .filter((c) => c.status === "PENDENTE")
    .reduce((acc, c) => acc + Number(c.valorApagar || 0), 0);

  const totalRecebido = clientesMes
    .filter((c) => c.status === "PAGO")
    .reduce((acc, c) => acc + Number(c.valorApagar || 0), 0);

  const qtdPendentes = clientesMes.filter(
    (c) => c.status === "PENDENTE"
  ).length;

  const qtdPagos = clientesMes.filter(
    (c) => c.status === "PAGO"
  ).length;

  const totalClientes = clientesMes.length;

  // =====================
  // DADOS DOS GRÁFICOS
  // =====================

  // 🧩 PIZZA - CLIENTES
  const pieClientes = [
    {
      name: "Pagos",
      population: qtdPagos,
      color: "#4CAF50",
      legendFontColor: "#000",
      legendFontSize: 12,
    },
    {
      name: "Pendentes",
      population: qtdPendentes,
      color: "#F44336",
      legendFontColor: "#000",
      legendFontSize: 12,
    },
  ];

  // 💰 PIZZA - FINANCEIRO
  const pieFinanceiro = [
    {
      name: "Recebido",
      population: totalRecebido,
      color: "#4CAF50",
      legendFontColor: "#000",
      legendFontSize: 12,
    },
    {
      name: "A Receber",
      population: totalReceber,
      color: "#F44336",
      legendFontColor: "#000",
      legendFontSize: 12,
    },
  ];

  // =====================
  // UI
  // =====================
  return (
    <ScrollView style={{ flex: 1 }}>
      <Header />

      <Text style={styles.title}>Dashboard</Text>

      {/* CARDS */}
      <View style={styles.container}>
        <View style={[styles.card, styles.green]}>
          <Text style={styles.cardTitle}>Recebido no mês</Text>
          <Text style={styles.cardValue}>
            {formatCurrency(totalRecebido)}
          </Text>
        </View>

        <View style={[styles.card, styles.red]}>
          <Text style={styles.cardTitle}>A receber</Text>
          <Text style={styles.cardValue}>
            {formatCurrency(totalReceber)}
          </Text>
        </View>

        <View style={[styles.card, styles.blue]}>
          <Text style={styles.cardTitle}>Clientes Pagos</Text>
          <Text style={styles.cardValue}>{qtdPagos}</Text>
        </View>

        <View style={[styles.card, styles.orange]}>
          <Text style={styles.cardTitle}>Pendentes</Text>
          <Text style={styles.cardValue}>{qtdPendentes}</Text>
        </View>

        <View style={[styles.card, styles.gray]}>
          <Text style={styles.cardTitle}>Total do mês</Text>
          <Text style={styles.cardValue}>{totalClientes}</Text>
        </View>
      </View>

      {/* 🧩 GRÁFICO CLIENTES */}
      <Text style={styles.subtitle}>Distribuição de Clientes</Text>
      <PieChart
        data={pieClientes}
        width={screenWidth - 20}
        height={220}
        chartConfig={{ color: () => "#000" }}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"15"}
        style={styles.chart}
      />

      {/* 💰 GRÁFICO FINANCEIRO */}
      <Text style={styles.subtitle}>Distribuição Financeira</Text>
      <PieChart
        data={pieFinanceiro}
        width={screenWidth - 20}
        height={220}
        chartConfig={{ color: () => "#000" }}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"15"}
        style={styles.chart}
      />
    </ScrollView>
  );
}

// =====================
// ESTILOS
// =====================
const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    marginTop: 20,
  },

  container: {
    padding: 10,
  },

  card: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 14,
    color: "#fff",
  },

  cardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },

  chart: {
    marginVertical: 10,
    borderRadius: 10,
    alignSelf: "center",
  },

  green: { backgroundColor: "#4CAF50" },
  red: { backgroundColor: "#F44336" },
  blue: { backgroundColor: "#2196F3" },
  orange: { backgroundColor: "#FF9800" },
  gray: { backgroundColor: "#607D8B" },
});