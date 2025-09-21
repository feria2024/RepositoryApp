import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { supabase } from '../supabaseClient';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function CreateReview() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id: repository_id } = route.params;
  const [rating, setRating] = useState('');
  const [text, setText] = useState('');

  const createReview = async () => {
  const { error } = await supabase.from('reviews').insert([
    {
      repository_id,
      rating: Number(rating),
      text,
    }
  ]);
  if (error) Alert.alert('Error', error.message);
  else {
    Alert.alert('¡Reseña creada!');
    navigation.goBack();
  }
};

  return (
    <View style={{padding: 20}}>
      <Text>Puntaje (1-5):</Text>
      <TextInput value={rating} onChangeText={setRating} keyboardType="numeric" style={{borderWidth: 1, marginBottom: 10}} />
      <Text>Reseña:</Text>
      <TextInput value={text} onChangeText={setText} style={{borderWidth: 1, marginBottom: 10}} multiline />
      <Button title="Crear reseña" onPress={createReview} />
    </View>
  );
}