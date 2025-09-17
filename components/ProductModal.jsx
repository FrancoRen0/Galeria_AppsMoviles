import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function ProductModal({ visible, product, resizeMode, setResizeMode, onClose }) {
  if (!product) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={styles.modalContent}>
        <Image
          source={product.imagen}
          style={styles.modalImage}
          resizeMode={resizeMode}
        />
        <Text style={styles.modalTitle}>{product.titulo}</Text>
        <Text>{product.descripcion}</Text>

        <View style={styles.resizeButtons}>
          {["cover", "contain", "stretch"].map((mode) => (
            <Pressable
              key={mode}
              style={styles.resizeButton}
              onPress={() => setResizeMode(mode)}
            >
              <Text>{mode}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.closeButton} onPress={onClose}>
          <Text style={{ color: "#fff" }}>Cerrar</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
    modalContent: { 
        flex: 1, 
        padding: 20, 
        alignItems: "center", 
        justifyContent: "center" 
    },
    modalImage: { 
        width: 250, 
        height: 200, 
        marginBottom: 12 
    },
    modalTitle: { 
        fontSize: 22, 
        fontWeight: "bold", 
        marginBottom: 10 
    },
    resizeButtons: { 
        flexDirection: "row", 
        marginVertical: 10 
    },
    resizeButton: {
        padding: 10,
        backgroundColor: "#ddd",
        marginHorizontal: 5,
        borderRadius: 6,
    },
    closeButton: {
        marginTop: 20,
        padding: 12,
        backgroundColor: "red",
        borderRadius: 8,
    },
});
