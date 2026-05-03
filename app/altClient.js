import Header from '@/components/Header';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  ActivityIndicator
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLocalSearchParams, router } from "expo-router";

// =====================
// HELPERS
// =====================
const formatCurrency = (value) => {
  const number = value.replace(/\D/g, "");
  return (Number(number) / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

const formatPhone = (value) => {
  const cleaned = value.replace(/\D/g, "").slice(0, 11);

  if (cleaned.length <= 10) {
    return cleaned.replace(/(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
  }
  return cleaned.replace(/(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
};

// =====================
// COMPONENTE
// =====================
export default function AltClient() {
  const { id } = useLocalSearchParams();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    nome: '',
    dataVencimento: '',
    valor: '',
    plano: '',
    telefone: ''
  });

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPlanoModal, setShowPlanoModal] = useState(false);

  // =====================
  // BUSCAR CLIENTE
  // =====================
  async function getData() {
    try {
      const response = await fetch(`http://192.168.0.118:8080/client/${id}`);
      if (!response.ok) throw new Error("Erro ao buscar cliente");

      const data = await response.json();

      setForm({
        nome: data.nome,
        dataVencimento: data.dataDeVencimento,
        valor: String(data.valorApagar * 100),
        plano: data.plano,
        telefone: String(data.telefone)
      });

      setDate(new Date(data.dataDeVencimento + "T00:00:00"));

    } catch (error) {
      Alert.alert("Erro", error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) getData();
  }, [id]);

  // =====================
  // VALIDAÇÃO
  // =====================
  const validar = () => {
    if (!form.nome.trim()) return "Nome é obrigatório";
    if (!form.dataVencimento) return "Data é obrigatória";
    if (!form.valor) return "Valor é obrigatório";
    if (!form.plano) return "Plano é obrigatório";
    if (!form.telefone) return "Telefone é obrigatório";
    return null;
  };

  // =====================
  // SUBMIT
  // =====================
  async function submitData() {
    const erro = validar();
    if (erro) return Alert.alert("Atenção", erro);

    setSaving(true);

    try {
      await fetch(`http://192.168.0.118:8080/client/alt/${id}`, {
        method: "PATCH",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          dataDeVencimento: form.dataVencimento,
          valorApagar: Number(form.valor) / 100,
          plano: form.plano,
          telefone: Number(form.telefone.replace(/\D/g, ""))
        })
      });

      Alert.alert("Sucesso", "Cliente atualizado!");
      router.back();

    } catch (error) {
      Alert.alert("Erro", error.message);
    } finally {
      setSaving(false);
    }
  }

  // =====================
  // INPUT HANDLER
  // =====================
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      handleChange(
        'dataVencimento',
        selectedDate.toISOString().split('T')[0]
      );
    }
  };

  // =====================
  // LOADING
  // =====================
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // =====================
  // UI
  // =====================
  return (
    <View style={{ flex: 1 }}>
      <Header />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Editar Cliente</Text>

          <TextInput
            placeholder="Nome"
            style={styles.input}
            value={form.nome}
            onChangeText={(text) => handleChange('nome', text)}
          />

          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={styles.input}
          >
            <Text>
              {form.dataVencimento || 'Selecionar data'}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="spinner"
              onChange={onChangeDate}
            />
          )}

          <TextInput
            placeholder="Valor"
            style={styles.input}
            keyboardType="numeric"
            value={formatCurrency(form.valor)}
            onChangeText={(text) =>
              handleChange('valor', text.replace(/\D/g, ""))
            }
          />

          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowPlanoModal(true)}
          >
            <Text>{form.plano || 'Selecionar plano'}</Text>
          </TouchableOpacity>

          <Modal visible={showPlanoModal} transparent>
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>

                {["PLANO1", "PLANO2"].map((p) => (
                  <TouchableOpacity
                    key={p}
                    onPress={() => {
                      handleChange('plano', p);
                      setShowPlanoModal(false);
                    }}
                  >
                    <Text style={styles.option}>{p}</Text>
                  </TouchableOpacity>
                ))}

                <TouchableOpacity onPress={() => setShowPlanoModal(false)}>
                  <Text style={styles.cancel}>Cancelar</Text>
                </TouchableOpacity>

              </View>
            </View>
          </Modal>

          <TextInput
            placeholder="Telefone"
            style={styles.input}
            keyboardType="phone-pad"
            value={formatPhone(form.telefone)}
            onChangeText={(text) =>
              handleChange('telefone', text)
            }
          />

          <TouchableOpacity
            style={[styles.button, saving && { opacity: 0.6 }]}
            onPress={submitData}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Salvar</Text>
            )}
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
}

// =====================
// ESTILOS
// =====================
const styles = StyleSheet.create({
 container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop : -20,
    padding: 20,
  },

  card: {
    width: '100%',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center'
  },

  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20
  },

  option: {
    padding: 12,
    fontSize: 16
  },

  cancel: {
    textAlign: 'center',
    color: 'red',
    marginTop: 10
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});