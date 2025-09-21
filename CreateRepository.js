import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { supabase } from '../supabaseClient';
import { useNavigation } from '@react-navigation/native';

export default function CreateRepository() {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('');
  const [stars, setStars] = useState('');
  const [forks, setForks] = useState('');

  const addRepo = async () => {
    const { error } = await supabase.from('repositories').insert([
      {
        full_name: fullName,
        description,
        language,
        stargazers_count: Number(stars),
        forks_count: Number(forks),
        // Puedes agregar más campos según tu tabla
      }
    ]);
    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('¡Repositorio creado!');
      navigation.goBack();
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Nombre completo:</Text>
      <TextInput value={fullName} onChangeText={setFullName} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Descripción:</Text>
      <TextInput value={description} onChangeText={setDescription} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Lenguaje:</Text>
      <TextInput value={language} onChangeText={setLanguage} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Estrellas:</Text>
      <TextInput value={stars} onChangeText={setStars} keyboardType="numeric" style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Forks:</Text>
      <TextInput value={forks} onChangeText={setForks} keyboardType="numeric" style={{ borderWidth: 1, marginBottom: 10 }} />
      <Button title="Agregar repositorio" onPress={addRepo} />
    </View>
  );
}