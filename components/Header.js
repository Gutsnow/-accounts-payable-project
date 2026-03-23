import { View, Text, StyleSheet, Button } from "react-native";
import { Ionicons } from '@expo/vector-icons'

export default function Header(){
    return(
        <View style={styles.container}>
      <Ionicons name="menu" style={styles.text}></Ionicons>
    </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    
  },
  text: {
    color : "black",
    margin : 20,
    padding : 10,
    backgroundColor : "#e3e3e3",
    width : "10%",
    borderRadius : 50,
    fontSize : 20,
    shadowColor: '#000',
    shadowOffset: {height: -2,width : -2},
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation : 9,
    
  }
});