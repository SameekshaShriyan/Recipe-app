import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text
} from "react-native";
import { mealAPI } from "../../services/api";

export default function RecipeDetails() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState<any>(null);

  useEffect(() => {
  if (!id) return;

  setMeal(null); // reset previous recipe

  mealAPI
    .get(`/lookup.php?i=${id}`)
    .then((res) => setMeal(res.data.meals[0]))
    .catch((err) => console.log(err));
}, [id]);


  if (!meal) return null;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <Text style={styles.title}>{meal.strMeal}</Text>

      <Text style={styles.section}>Instructions</Text>
      <Text style={styles.text}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  image: { width: "100%", height: 250, borderRadius: 10 },
  title: { fontSize: 22, fontWeight: "700", marginVertical: 10 },
  section: { fontSize: 18, fontWeight: "600", marginTop: 10 },
  text: { marginTop: 6, lineHeight: 20 },
});
