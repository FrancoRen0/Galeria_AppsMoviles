import { useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function GaleriaScreen() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [resizeMode, setResizeMode] = useState("cover");
  const [favorites, setFavorites] = useState([]);

  const productos = [
    {
      id: "1",
      titulo: "Camisa",
      precio: "$20000",
      descripcion: "Camiseta de algodón 100% suave.",
      imagen: require("../assets/camisa.png"), // local
    },
    {
      id: "2",
      titulo: "Zapatillas",
      precio: "$160000",
      descripcion: "Zapatillas deportivas para correr.",
      imagen: { uri: "https://picsum.photos/300/200" }, // por URI
    },
    {
      id: "3",
      titulo: "Mochila",
      precio: "$40",
      descripcion: "Mochila resistente para viajes.",
      imagen: { uri: "https://picsum.photos/300/201" },
    },
  ];

  const filtered = productos.filter((p) =>
    p.titulo.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar producto..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() => setSelected(item)}
            onLongPress={() => toggleFavorite(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
      />

      <ProductModal
        visible={!!selected}
        product={selected}
        resizeMode={resizeMode}
        setResizeMode={setResizeMode}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
});
