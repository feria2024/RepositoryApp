import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ActivityIndicator, Button } from 'react-native';
import { supabase } from '../supabaseClient';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';

export default function RepositoryDetails() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params;
  const [repo, setRepo] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      console.log('Cargando detalles del repo', id);

      const { data: repoData, error: repoError } = await supabase.from('repositories').select('*').eq('id', id).single();
      if (repoError) console.log('Repo error:', repoError);
      setRepo(repoData);

      const { data: reviewsData, error: reviewsError } = await supabase
        .from('reviews')
        .select('*') // <--- Cambiado aquí
        .eq('repository_id', id)
        .order('created_at', { ascending: false });

      if (reviewsError) console.log('Reviews error:', reviewsError);
      setReviews(reviewsData || []);
      setLoading(false);
    } catch (e) {
      console.log('Error inesperado:', e);
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [id])
  );

  if (loading) return <Text>Cargando...</Text>;
  if (!repo) return <Text>No encontrado</Text>;

  return (
    <View style={{padding: 20}}>
      <Text style={{fontWeight: 'bold', fontSize: 20}}>{repo.full_name}</Text>
      <Text>{repo.description}</Text>
      <Text>Lenguaje: {repo.language}</Text>
      <Text>⭐ {repo.stargazers_count} | 🍴 {repo.forks_count} | Rating: {repo.rating_average}</Text>
      <Button
        title="Agregar reseña"
        onPress={() => navigation.navigate('CreateReview', { id })}
      />
      <Text style={{marginTop: 10, fontWeight: 'bold'}}>Reseñas:</Text>
      {reviews.map(r => (
        <View key={r.id} style={{marginTop: 5, paddingBottom: 5, borderBottomWidth: 1}}>
          <Text>⭐ {r.rating} - {r.text}</Text>
          <Text style={{color: '#888', fontSize: 12}}>
            {new Date(r.created_at).toLocaleString()}
          </Text>
        </View>
      ))}
    </View>
  );
}