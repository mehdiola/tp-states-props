import React, { useState } from 'react';
import { View, Text, Button, TextInput, FlatList, StyleSheet } from 'react-native';

// affichage des noms avec un bouton de suppression
const NameItem = ({ name, onDelete }) => {
  return (
    <View style={styles.nameContainer}>
      <Text style={styles.nameText}>{name}</Text>
      <Button title="Supprimer" color="#FF4C4C" onPress={onDelete} />
    </View>
  );
};

export default function App() {
  // useState pour la liste des noms
  const [names, setNames] = useState([]);
  // useState pour les nouveau noms
  const [newName, setNewName] = useState('');

  // Ajout des noms à la liste
  const addName = () => {
    if (newName.trim() !== '') {
      setNames([newName, ...names]);
      setNewName('');
    }
  };

  // Supprimer des noms
  const deleteName = (indexToRemove) => {
    setNames(names.filter((_, index) => index !== indexToRemove));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des noms :</Text>
      {/* Barre de saisie */} 
      <TextInput
        style={styles.input}
        placeholder="Entrez un nom"
        value={newName}
        onChangeText={setNewName}
      />

      <Button title="Ajouter" onPress={addName} />

      {/* Liste des noms */} 
      <FlatList
        style={styles.list}
        data={names}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <NameItem
            name={item}
            onDelete={() => deleteName(index)}
          />
        )}
      />
    </View>
  );
}

// les styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5FCFF',
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  list: {
    marginTop: 20,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8E8E8',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  nameText: {
    fontSize: 18,
  },
});
