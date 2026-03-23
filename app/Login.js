
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function Login(){

  const router = useRouter();

  const [user, setUser] = useState({
    email : "",
    password : ""
  })

  const [error,setError] = useState(false);

  async function submitData(user){
    if(user.email === "" || user.password === ""){
      setError(true);
      return Alert.alert("Erro, Usuário e senha devem ser preenchidos!");
    }
    if(user.email ==="t" && user.password === "123"){
      router.push('/home')
    }
    // try{
    // const data = await fetch("localhost:8080/auth/login", {
    //     method : "POST",
    //     headers : {"Content-type" : "application/json"},
    //     body : JSON.stringify(user)
    // })
    // const response = await data.json()
    // }
    // catch(error){
    //     Alert.alert(error.message)
    // }
    
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.logoContainer}>
        
      </View>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Registre-se</Text>
        <View style={styles.card}>
         
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, error && {borderColor : "#e53e53"}]}
              value={user.email}
              onChangeText={(e) => setUser(prev => ({...user,email : e}))}
              
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={[styles.input, error && {borderColor : "#e53e53"}]}
              value={user.password}
              onChangeText={(e) => setUser(prev => ({...user,password: e}))}
              
              placeholderTextColor="#999"
              secureTextEntry
            />
          </View>
          <TouchableOpacity style={styles.button} onPress={() => submitData(user)}>
            <Text style={styles.buttonText}>Enviar</Text>
          </TouchableOpacity>
          <View style={styles.register}>
            <Text style={{color : 'blue'}} onPress={() => router.push('/Register')}>Cadastre-se agora</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor : "#fbfbfb"
  },
  background: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 190,
  },
    formContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: 24,
      color: '#000000',
      marginBottom: 20,
      marginTop: 12,
    },
    card: {
      width: '80%',
      backgroundColor: '#fff',
      borderRadius: 20,
      shadowColor: '#000',
      shadowOffset: {height: 4,width : 4},
      shadowOpacity: 0.2,
      shadowRadius: 8,
      padding: 20,
      elevation : 9,
      marginBottom: 20,
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 16,
      color: '#333',
    },
    input: {
      height: 40,
      borderRadius:6,
      borderWidth: 1,
      borderColor: '#ddd',
      color: '#333',
      paddingLeft:10,
    },
    button: {
      width: '100%',
      height: 40,
      backgroundColor: '#0045f4',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
    },
    register: {
      alignItems : 'center',
      marginTop : 10
    }
  };
  
     