import { SafeAreaProvider } from "react-native-safe-area-context";
import Home from "./home"
import Login from "./login"
import RegisterCLient from "./registerClient"
import { StyleSheet, View } from "react-native";


export default function App() {
  return (
    <SafeAreaProvider style={styles.container}>
       <Home />
      
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  main : {
    height : "100%"
  },
   container: {
    flex: 1,
    marginTop : 40
    
  }
})