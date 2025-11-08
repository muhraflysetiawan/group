// import React from 'react';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { headerHomeScreen, menuHomeScreen, textstyle } from '../styles/Style';
import { MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {

  const [selected, setSelected] = useState('WEEK');
  

  return (
    <View style={headerHomeScreen.container}>


      <View style={headerHomeScreen.content}>
        <Image source={require('../assets/logo_acmo_white.png')} style={headerHomeScreen.logo}/>
        <View style={headerHomeScreen.content_text}>
          <Text style={headerHomeScreen.content_text1}>Hello</Text>
          <Text style={headerHomeScreen.content_text2}>Muhammad Rafly S.</Text>
        </View>
        <View style={headerHomeScreen.content_icon}>
          <TouchableOpacity>
            <MaterialIcons name="notifications" size={32} color="white" style={headerHomeScreen.content_icon1}/>
          </TouchableOpacity>
          <TouchableOpacity>
            <MaterialIcons name="chat" size={32} color="white" style={headerHomeScreen.content_icon2}/>
          </TouchableOpacity>
        </View>
      </View>


      <View style={menuHomeScreen.container}>

        <View style={menuHomeScreen.container_button}>
          <View style={menuHomeScreen.container_button_content}>
            {['WEEK', 'MONTH', 'YEAR'].map((item) => (
              <TouchableOpacity key={item} onPress={() => setSelected(item)} style={[ menuHomeScreen.button, selected === item && menuHomeScreen.button_active, ]}>
                <Text style={[ menuHomeScreen.content_text, selected === item && menuHomeScreen.content_text_active, ]} > {item} </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={menuHomeScreen.total_summary}>
          <View style={menuHomeScreen.income}>
            <Text style={menuHomeScreen.income_text1}>Income</Text>
            <Text style={menuHomeScreen.income_text2}>Rp5.000.000</Text>
          </View>
          <View style={menuHomeScreen.expenses}>
            <Text style={menuHomeScreen.expenses_text1}>Expenses</Text>
            <Text style={menuHomeScreen.expenses_text2}>Rp2.000.000</Text>
          </View>
        </View>

        <View style={menuHomeScreen.profit_info}>
          <View style={menuHomeScreen.netprofit}>
            <Text style={menuHomeScreen.netprofit_text1}>Net profit</Text>
            <Text style={menuHomeScreen.netprofit_text2}>Rp3.000.000</Text>
          </View>
          <View style={menuHomeScreen.profit}>
            <Text style={menuHomeScreen.profit_text1}>This month +10%</Text>
          </View>
        </View>

        <View style={menuHomeScreen.diagram_container}>
          <View style={menuHomeScreen.diagram}>
            <View style={[menuHomeScreen.diagram_bar, {height:68}]}></View>
            <View style={[menuHomeScreen.diagram_bar, {height:128}]}></View>
            <View style={[menuHomeScreen.diagram_bar, {height:80, backgroundColor: '#F88128'}]}></View>
            <View style={[menuHomeScreen.diagram_bar, {height:154}]}></View>
            <View style={[menuHomeScreen.diagram_bar, {height:114, backgroundColor: '#F88128'}]}></View>
            <View style={[menuHomeScreen.diagram_bar, {height:56, backgroundColor: '#F88128'}]}></View>
          </View>
          <View style={menuHomeScreen.diagram_info}>
            <Text style={menuHomeScreen.diagram_text1}>Jan</Text>
            <Text style={menuHomeScreen.diagram_text1}>Feb</Text>
            <Text style={menuHomeScreen.diagram_text1}>Mar</Text>
            <Text style={menuHomeScreen.diagram_text1}>Apr</Text>
            <Text style={menuHomeScreen.diagram_text1}>Mei</Text>
            <Text style={menuHomeScreen.diagram_text1}>Jun</Text>
          </View>
        </View>

        <View>
          <View>
            <Text>Jun</Text>
          </View>
          <View>
            <View>
              <TouchableOpacity>
                <Text>Klik</Text>
              </TouchableOpacity>
              <Text>Klik</Text>
            </View>
            <View>
              <TouchableOpacity>
                <Text>Klik</Text>
              </TouchableOpacity>
              <Text>Klik</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
