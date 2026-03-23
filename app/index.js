import { SafeAreaProvider } from "react-native-safe-area-context";
import Home from "./home"
import Login from "./Login"
import { StyleSheet, View } from "react-native";


export default function App() {
  return (
    <SafeAreaProvider style={styles.container}>
      {/* <Home /> */}
      <Login />
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  main : {
    height : "100%"
  },
   container: {
    flex: 1,
    
  }
})