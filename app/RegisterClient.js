import Header from '@/components/Header';
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function RegisterClient() {
  const [form, setForm] = useState({
    nome: '',
    dataVencimento: '',
    valor: '',
    plano: '',
    telefone: ''
  });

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

        <TextInput
          placeholder="Data de Vencimento (YYYY-MM-DD) *"
          style={styles.input}
          value={form.dataVencimento}
          onChangeText={(text) => handleChange('dataVencimento', text)}
        />

        <TextInput
          placeholder="Valor a pagar *"
          style={styles.input}
          keyboardType="numeric"
          value={form.valor}
          onChangeText={(text) => handleChange('valor', text)}
        />

        <TextInput
          placeholder="Plano *"
          style={styles.input}
          value={form.plano}
          onChangeText={(text) => handleChange('plano', text)}
        />

        <TextInput
          placeholder="Telefone *"
          style={styles.input}
          keyboardType="phone-pad"
          value={form.telefone}
          onChangeText={(text) => handleChange('telefone', text)}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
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
  }
});
