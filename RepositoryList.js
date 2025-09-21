import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Button } from 'react-native';
import { supabase } from '../supabaseClient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

export default function RepositoryList() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const fetchRepos = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('repositories').select('*');
    if (!error && Array.isArray(data)) setRepos(data);
    setLoading(false);
  };

  // Refresca la lista cada vez que la pantalla toma foco
  useFocusEffect(
    useCallback(() => {
      fetchRepos();
    }, [])
  );

  if (loading) return <ActivityIndicator />;

  if (repos.length === 0) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button
        title="Agregar repositorio"
        onPress={() => navigation.navigate('CreateRepository')}
      />
      <Text>No hay repositorios</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Button
        title="Agregar repositorio"
        onPress={() => navigation.navigate('CreateRepository')}
      />
      <FlatList
        data={repos}
        keyExtractor={item => item.id?.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('RepositoryDetails', { id: item.id })}>
            <View style={{ padding: 20, borderBottomWidth: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{item.full_name}</Text>
              <Text>{item.description}</Text>
              <Text>⭐ {item.stargazers_count} | 🍴 {item.forks_count} | 🏷 {item.language}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}