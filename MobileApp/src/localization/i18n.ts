// import i18n from 'i18n-js';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import en from './en.json';
// import hi from './hi.json';
// import { NativeModules, Platform } from 'react-native';

// // Helper to get device language
// const getDeviceLanguage = () => {
//   const locale =
//     Platform.OS === 'ios'
//       ? NativeModules.SettingsManager.settings.AppleLocale ||
//         NativeModules.SettingsManager.settings.AppleLanguages[0]
//       : NativeModules.I18nManager.localeIdentifier;

//   return locale?.split('_')[0] || 'en';
// };

// // Set translations
// i18n.fallbacks = true;
// i18n.translations = { en, hi };

// // Set language manually
// export const setAppLanguage = async (lang: 'en' | 'hi') => {
//   i18n.locale = lang;
//   try {
//     await AsyncStorage.setItem('appLang', lang);
//   } catch (e) {
//     console.error('Failed to save language to storage:', e);
//   }
// };

// // Init on load
// export const initAppLanguage = async () => {
//   try {
//     const storedLang = await AsyncStorage.getItem('appLang');
//     i18n.locale = storedLang || getDeviceLanguage();
//   } catch (e) {
//     console.error('Failed to load language from storage:', e);
//     i18n.locale = getDeviceLanguage();
//   }
// };

// export default i18n;
