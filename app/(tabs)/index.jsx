import { View, Text, ScrollView, Image, Pressable, StyleSheet, TextInput, } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../contexts/ThemeContext";
import Icon from 'react-native-vector-icons/Ionicons';
import { useState } from "react";


const pizzas = [
  { id: 1, name: "Margherita", price: "$8.99", image: "https://i.imgur.com/fpT9Fnt.jpeg" },
  { id: 2, name: "Pepperoni", price: "$10.99", image: "https://amici.ph/cdn/shop/files/CLASSICPEPPERONI_1200x.jpg?v=1747245899" },
  { id: 3, name: "Hawaiian", price: "$9.99", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOu966OtyyOj-T02fw8WFGOUkO_z3-VT9Fjg&s" },
  { id: 4, name: "Veggie", price: "$8.50", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBEuEwWEukb4MQVq8bnZFVX4T-Hhk5e2855oWKcgOsDKymIPZ-fyhVDtW1J_Th6Pyv0bXyFdczpzFu5QEGxykl9A-kDSFaXZEF1_tX3pY&s=10" },
  { id: 5, name: "BBQ Chicken", price: "$11.50", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5DXL5NNyEIIFk1H8LmLj38WqrxJEQepD8Dw&s" },
];

export default function Home() {
  const router = useRouter();
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");


  // Filter pizzas based on search input
  const filteredPizzas = pizzas.filter(pizza =>
    pizza.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header with profile, cart & logout */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Pizza Time</Text>
        <View style={styles.headerButtons}>
          <Pressable onPress={toggleTheme} style={[styles.iconButton, { backgroundColor: theme.primary }]}>
            <Icon
              name={isDarkMode ? "moon" : "sunny"} // icon name
              size={24} // size in pixels
              color={isDarkMode ? "#1a095eff" : "#FFA500"} // optional color
            />
          </Pressable>
          <Pressable onPress={() => router.push("/profile")} style={[styles.iconButton, { backgroundColor: theme.primary }]}>
            <Icon
              name={"people"} // icon name
              size={24} // size in pixels
              color={isDarkMode ? "#ffffffff" : "#000000ff"}
            />
          </Pressable>
          <Pressable onPress={() => router.push("/cart")} style={[styles.iconButton, { backgroundColor: theme.primary }]}>
            <Icon
              name={"cart"} // icon name
              size={24} // size in pixels
              color={isDarkMode ? "#ffffffff" : "#000000ff"}
            />
          </Pressable>
        </View>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: theme.cardBackground, marginBottom: 15 }]}>
        <TextInput
          placeholder="Search pizzas..."
          placeholderTextColor={theme.textSecondary}
          style={[styles.searchInput, { color: theme.text }]}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Pizza list */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {filteredPizzas.map((pizza) => (
          <View key={pizza.id} style={[styles.card, { backgroundColor: theme.cardBackground }]}>
            <Image source={{ uri: pizza.image }} style={styles.pizzaImage} />
            <Text style={[styles.pizzaName, { color: theme.text }]}>{pizza.name}</Text>
            <Text style={[styles.pizzaPrice, { color: theme.textSecondary }]}>{pizza.price}</Text>
            <Pressable style={[styles.orderButton, { backgroundColor: theme.danger }]}>
              <Text style={styles.orderButtonText}>Order</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 10,
  },
  title: { fontSize: 28, fontWeight: "700" },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 20,
  },
  scrollContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  card: {
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  pizzaImage: { width: 150, height: 150, borderRadius: 12, marginBottom: 10 },
  pizzaName: { fontSize: 20, fontWeight: "600" },
  pizzaPrice: { fontSize: 16, marginBottom: 10 },
  orderButton: { padding: 10, borderRadius: 8, alignItems: "center", width: 150 },
  orderButtonText: { color: "#fff", fontWeight: "700" },
  searchInput: {
    fontSize: 16,
  },
  searchContainer: {
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  }
});