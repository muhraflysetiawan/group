import { StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  backgroundACMO: {
    top: 0,
    position: 'absolute',
    resizeMode: 'cover',
    width: screenWidth,
  },
  logoACMO: {
    position: 'absolute',
    top: 120,
    width: 200,
    height: 200,
    resizeMode: 'contain',
  }
});

export const inputbox = StyleSheet.create({
  container: {
    zIndex: 5,
    gap: 8,
    top: 40,
    justifyContent: 'center',
  },
  inputText: {
    elevation: 4,
    width: 354,
    height: 48,
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  passwordContainer: {
    flexDirection: 'row',
    backgroundColor: 'red',
    elevation: 4,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  password: {
    width: 310,
    height: 48,
    paddingTop: 4,
    paddingLeft: 8,
    
  },
  icon: {
    marginTop: 12,
    width: 24,
    height: 24,
  },
});

export const textstyle = StyleSheet.create({
  textsize14: {
    fontSize: 16,
    color: '#54B435',
  },
  textbold: {
    fontWeight: 'bold',
  },
});

export const form = StyleSheet.create({
  container: {
    top: 64,
    gap: 8,
  },
});

export const buttonstyle = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonSignIn: {
    top: 40,
    width: 266,
    height: 48,
    backgroundColor: '#F88128',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 4,
  },
  buttonGoogle: {
    alignItems: 'center',
    elevation: 4,
    top: 40,
    width: 80,
    height: 48,
    backgroundColor: '#fff',
    paddingVertical: 4,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  googleLogo: {
    width: 40,
    height: 40,
  },
});

export const textlink = StyleSheet.create({
  container: {
    top: 66,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  textlinkClick: {
    color: '#F88128',
    textDecorationLine: 'underline',
  },
}); 

// HomeScreen
export const headerHomeScreen = StyleSheet.create({
  container: {
    margin: 0,
    padding: 0,
  },
  content: {
    backgroundColor: '#54B435',
    height: 80,
    borderRadius: 10,
    height: 80,
    flexDirection: 'row',
  },
  logo: {
    marginLeft: 12,
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  texthome: {
    fontSize: 16,
    color: '#54B435',
  },
  content_text1: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 16,
  },
  content_text2: {
    color: 'white',
    fontSize: 14,
  },
  content_text: {
    backgroundColor: 'red',
    width: 140,
    height: 44,
    top: 20,
  },
  content_icon: {
    justifyContent: 'flex-end',
    gap: 16,
    alignItems: 'center',
    flexDirection: 'row',
    width: 140,
    height: 44,
    top: 20,
  },
});

export const menuHomeScreen = StyleSheet.create({
  container: {
    alignItems: 'center',
    top: 48,
    // backgroundColor: 'red',
  },
  container_button_content: {
    justifyContent: 'center',
    gap: 1,
    flexDirection: 'row',
    backgroundColor: 'white',
    alignItems: 'center',
    height: 56,
    width: 354,
    borderRadius: 10,
    elevation: 4,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    height: 40,
    width: 112,
    borderRadius: 5,
  },
  button_active: {
    backgroundColor: '#F88128',
  },
  content_text: {
    fontWeight: 'bold',
    color: '#F88128',
    fontSize: 16,
  },
  content_text_active: {
    color: 'white',
  },
  total_summary: {
    top: 32,
    height: 120,
    flexDirection: 'row',
    gap: 16,
  },
  income: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 169,
    backgroundColor: '#54B435',
    borderRadius: 10,
  },
  expenses: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 169,
    backgroundColor: '#F88128',
    borderRadius: 10,
  },
  income_text1: {
    color: 'white',
    fontSize: 16,
  },
  income_text2: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 20,
  },
  expenses_text1: {
    color: 'white',
    fontSize: 16,
  },
  expenses_text2: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 20,
  },
  profit_info: {
    top: 64,
    width: 354,
    flexDirection: 'row',
  },
  netprofit: {
    width: 177,
  },
  profit: {
    alignItems: 'flex-end',
    width: 177,
  },
  netprofit_text1: {
    color: 'black',
    fontSize: 16,
  },
  netprofit_text2: {
    fontWeight: 'bold',
    color: '#54B435',
    fontSize: 16,
  },
  profit_text1: {
    color: '#54B435',
    fontSize: 16,
  },
  diagram_container: {
    alignItems: 'center',
    top: 96,
    width: 354,
    height: 240,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: 'rgba(241, 201, 59, 0.3)',
  },
  diagram: {
    marginTop: 6,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 8,
    width: 322,
    height: 194,
  },
  diagram_bar: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: '#54B435',
    width: 47,
  },
  diagram_info: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#F1C93B',
    width: 354,
    height: 40,
  },
  diagram_text1: {
    textAlignVertical: 'center',
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    width: 47,
    height: 40,
  },
});