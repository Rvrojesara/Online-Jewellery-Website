import { StyleSheet, Text, View } from 'react-native'
import React , { useState } from 'react'
import { Switch } from 'react-native-web'

const Settings = () => {
    const[isDarkMode,setIsDarkMode]=useState(false);

    const toggleswitch=()=>{
       setIsDarkMode(!isDarkMode)
    };
  return (
    
       <View style={isDarkMode?styles.darkcontainer:styles.lightcontainer}>
      
      <Switch style={styles.switchstyle}
      value={isDarkMode}
      onValueChange={toggleswitch}></Switch>
      <Text style={isDarkMode?styles.darktext:styles.lighttext}>
      {isDarkMode? "Dark Mode":"Light Mode"}</Text>
    </View>
  )
}

export default Settings

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center"       
    },
    switchstyle:{
        transform:[{scaleX:1.5},{scaleY:1.5}]
    },
    darkcontainer:{
         backgroundColor:"black",
         flex:1,
         alignItems:"center",
         justifyContent:"center"    
    },
    lightcontainer:{
            backgroundColor:"white" ,  
            flex:1,
            alignItems:"center",
            justifyContent:"center",
    },
    darktext:{
        color:"white",
        fontWeight:"bold",
        fontSize:25,
        
    },
    lighttext:{
        color:"black",
        fontWeight:"bold",
        fontSize:25,
        
    }
})