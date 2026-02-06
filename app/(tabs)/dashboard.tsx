import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import RecipeCard from "../../components/ui/RecipeCard";
import { mealAPI } from "../../services/api";

export default function Dashboard() {
  const [meals, setMeals] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = () => {
    mealAPI
      .get("/search.php?s=")
      .then((res) => setMeals(res.data.meals || []))
      .catch((err) => console.log(err));
  };

  const searchMeals = () => {
    mealAPI
      .get(`/search.php?s=${search}`)
      .then((res) => setMeals(res.data.meals || []))
      .catch((err) => console.log(err));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍽️ Recipes</Text>

      <TextInput
        placeholder="Search recipe..."
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={searchMeals}
        style={styles.input}
      />

      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <RecipeCard
            meal={item}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/recipe",
                params: { id: item.idMeal },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#f5f5f5",
  },
});
