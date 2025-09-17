import { Image, Pressable, StyleSheet, Text } from "react-native";

export default function ProductCard({ item, isFavorite, onPress, onLongPress }) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.card, isFavorite && styles.favCard]}
    >
      <Image source={item.imagen} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{item.titulo}</Text>
      <Text style={styles.price}>{item.precio}</Text>
      {isFavorite && <Text style={styles.favMark}>★</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    padding: 10,
    marginVertical: 6,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
    position: "relative",
  },
  favCard: {
    borderWidth: 2,
    borderColor: "gold",
  },
  favMark: {
    position: "absolute",
    top: 5,
    right: 10,
    fontSize: 20,
    color: "gold",
  },
  image: { width: 120, height: 80, borderRadius: 6 },
  title: { fontSize: 16, fontWeight: "bold", marginTop: 6 },
  price: { color: "green", marginTop: 4 },
});
