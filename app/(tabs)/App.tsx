// App.tsx
// Lab 10 — Bottom Tab Navigation (React Navigation v6)
// Objectif : Remplacer Stack Navigation par Bottom Tabs (Login / Welcome)
// ⚠️ Selon l’énoncé : modifier uniquement App (navigation)

import React from 'react';
import { View, StyleSheet } from 'react-native';

// Conteneur global de navigation (obligatoire)
import { NavigationContainer } from '@react-navigation/native';

// Bottom tabs navigator
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Écrans existants (adapter le chemin si tes fichiers sont dans /screens)
import LoginScreen from '@/LoginScreen';
import WelcomeScreen from '@/WelcomeScreen';

/**
 * (Optionnel) Si ton starter code a déjà Header/Footer, tu peux les garder :
 * import Header from './components/Header';
 * import Footer from './components/Footer';
 */

// ------------------------------
// ✅ Noms améliorés (constants)
// ------------------------------

// On centralise les noms des routes pour éviter les erreurs ("Login" vs "login")
const ROUTE_NAMES = {
  LOGIN: 'Login',
  WELCOME: 'Welcome',
} as const;

// Création de l’instance des tabs (une seule fois)
const BottomTabs = createBottomTabNavigator();

/**
 * Navigateur principal de l’app : Bottom Tabs
 * Séparé en composant pour garder App() propre.
 */
function RootTabNavigator(): React.JSX.Element {
  return (
    <BottomTabs.Navigator
      // Écran affiché au démarrage
      initialRouteName={ROUTE_NAMES.LOGIN}
      // Options globales appliquées à tous les écrans de tabs
      screenOptions={{
        /**
         * ✅ Ici on personnalise un peu la barre du haut pour ressembler à l’image
         * - couleur "peach"
         * - titre centré
         */
        headerStyle: { backgroundColor: '#E7A38D' },
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: '600' },

        /**
         * ✅ Tabs en bas
         * Un style simple (sans icônes) comme sur la capture
         */
        tabBarStyle: { backgroundColor: '#FFFFFF' },
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#8A8A8A',

    
      }}
    >
      {/* Onglet 1 : Login */}
      <BottomTabs.Screen
        name={ROUTE_NAMES.LOGIN}
        component={LoginScreen}
        options={{
          // Texte affiché en bas (si tu veux changer le libellé)
          tabBarLabel: 'Login',
          // Titre affiché en haut
          title: 'Login',
        }}
      />

      {/* Onglet 2 : Welcome */}
      <BottomTabs.Screen
        name={ROUTE_NAMES.WELCOME}
        component={WelcomeScreen}
        options={{
          tabBarLabel: 'Welcome',
          title: 'Welcome',
        }}
      />
    </BottomTabs.Navigator>
  );
}

export default function App(): React.JSX.Element {
  return (
    // NavigationContainer doit envelopper toute la navigation
    <NavigationContainer>
      <View style={styles.appWrapper}>
        {/* (Optionnel) Header global existant */}
        {/* <Header /> */}

        {/* Zone centrale où les écrans s’affichent */}
        <View style={styles.mainArea}>
          <RootTabNavigator />
        </View>

        {/* (Optionnel) Footer global existant */}
        {/* <Footer /> */}
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  // Conteneur principal
  appWrapper: { flex: 1 },

  // Zone centrale
  mainArea: { flex: 1 },
});
