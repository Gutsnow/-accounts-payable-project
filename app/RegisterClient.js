import Header from '@/components/Header';
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';


export default function RegisterClient() {
  const [form, setForm] = useState({
    nome: '',
    dataVencimento: '',
    valor: '',
    plano: '',
    telefone: ''
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [showPlanoModal, setShowPlanoModal] = useState(false);
  

const onChangeDate = (event, selectedDate) => {
  setShowDatePicker(false);
  if (selectedDate) {
    setDate(selectedDate);

    // formatando para YYYY-MM-DD (igual seu backend espera)
    const formatted = selectedDate.toISOString().split('T')[0];
    handleChange('dataVencimento', formatted);
  }
};

  async function submitData(form) {
    try{
      const response = await fetch("http://192.168.0.118:8080/client/save",{
        method : "POST",
        headers : { "Content-type" : "application/json"},
        body : JSON.stringify(form)
      })
        if(!response.ok){
          const message = await response.json();
          Alert.alert(message)
        }
      Alert.alert("Cadastrado com sucesso!");

    } catch (error){
      Alert.alert(error.message);
    }
    
  }

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    console.log('Dados do cliente:', form);
  };

  return (
    <View style={{display : 1}}>
      <Header/>
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Cadastro de Cliente</Text>

        

        <TextInput
          placeholder="Nome *"
          style={styles.input}
          value={form.nome}
          onChangeText={(text) => handleChange('nome', text)}
        />

        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.input}>
  <Text>
    {form.dataVencimento || 'Selecionar data de vencimento *'}
  </Text>
</TouchableOpacity>

{showDatePicker && (
  <DateTimePicker
    value={date}
    mode="date"
    display="spinner"
    onChange={onChangeDate}
    locale="pt-BR"
  />
)}

        <TextInput
          placeholder="Valor a pagar *"
          style={styles.input}
          keyboardType="numeric"
          value={form.valor}
          onChangeText={(text) => handleChange('valor', text)}
        />

        <TouchableOpacity
  style={styles.input}
  onPress={() => setShowPlanoModal(true)}
>
  <Text style={{ color: form.plano ? '#000' : '#999' }}>
    {form.plano || 'Selecione um plano *'}
  </Text>
</TouchableOpacity>

<Modal
  visible={showPlanoModal}
  transparent
  animationType="fade"
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>

      <TouchableOpacity
        onPress={() => {
          handleChange('plano', 'PLANO1');
          setShowPlanoModal(false);
        }}
      >
        <Text style={styles.option}>Plano 1</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          handleChange('plano', 'PLANO2');
          setShowPlanoModal(false);
        }}
      >
        <Text style={styles.option}>Plano 2</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setShowPlanoModal(false)}>
        <Text style={styles.cancel}>Cancelar</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>

        <TextInput
          placeholder="Telefone *"
          style={styles.input}
          keyboardType="phone-pad"
          value={form.telefone}
          onChangeText={(text) => handleChange('telefone', text)}
        />

        <TouchableOpacity style={styles.button} onPress={() => submitData(form)}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop : 40,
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
    color: '#000'
  },
  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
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
    fontSize: 16,
    paddingVertical: 12
  },

  cancel: {
    marginTop: 10,
    textAlign: 'center',
    color: 'red'
  }
});
