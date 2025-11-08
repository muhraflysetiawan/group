import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, Alert, } from 'react-native';
import { styles, inputbox, textstyle, form, buttonstyle, textlink } from '../styles/Style';
import { MaterialIcons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    
    const handleLogin = () => {
        if (username === 'rafly' && password === 'syntia') {
            navigation.replace('LabaRugi'); // ganti ke halaman home
        } else {
            Alert.alert('Login Gagal', 'Username atau password salah!');
        }
    };
    
    return (
    <View style={styles.container}>
        <Image source={require('../assets/backgroundACMO.png')} style={styles.backgroundACMO} pointerEvents="none"/>
        <Image source={require('../assets/logoACMO.png')} style={styles.logoACMO}/>
        
        <View style={form.container}>

            <View style={inputbox.container}>
                <Text style={[textstyle.textsize14, textstyle.textbold]}>Username</Text>
                <TextInput style={inputbox.inputText} placeholder="Username" value={username} onChangeText={setUsername}/>
            </View>
            
            <View style={inputbox.container}>
                <Text style={[textstyle.textsize14, textstyle.textbold]}>Password</Text>

                <View style={inputbox.passwordContainer}>
                    <View style={inputbox.password}>
                        <TextInput placeholder="Password" value={password} onChangeText={setPassword}/>
                    </View>
                    <View style={inputbox.icon}>
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <MaterialIcons name={showPassword ? 'visibility' : 'visibility-off'} size={24} color="#F88128"/>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
            
            <View style={buttonstyle.container}>

                <TouchableOpacity style={buttonstyle.buttonSignIn} onPress={handleLogin}>
                    <Text style={buttonstyle.buttonText}>SIGN IN</Text>
                </TouchableOpacity>

                <TouchableOpacity style={buttonstyle.buttonGoogle} onPress={handleLogin}>
                    <Image source={require('../assets/google.png')} style={buttonstyle.googleLogo}/>
                </TouchableOpacity>

            </View>
            
            <View style={textlink.container}>
                <Text style={textlink.text}>Don't have an account? </Text>
                <TouchableOpacity style={textlink.textlinkSignUp}>
                    <Text style={textlink.textlinkClick}>Sign Up</Text>
                </TouchableOpacity>
            </View>
            
            <View style={textlink.container}>
                <Text style={textlink.text}>Forgot password? </Text>
                <TouchableOpacity style={textlink.textlinkSignUp}>
                    <Text style={textlink.textlinkClick}>Reset</Text>
                </TouchableOpacity>
            </View>

        </View>

    </View>
  );
}