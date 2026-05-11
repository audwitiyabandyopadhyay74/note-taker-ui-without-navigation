import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
    ImageBackground,
    KeyboardAvoidingView,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
    useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Edit = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const theme = useColorScheme();
  const handleSave = () => {
    console.log("Saving:", { title, description });
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme === "dark" ? "#000" : "#000" },
      ]}
    >
      <ImageBackground
        source={require("../../assets/images/41dmgoeFHtL._AC_SR290,290_.jpg")}
        style={styles.ImageBackground}
        resizeMode="cover"
      >
        {/* Back button at top left */}
        <Pressable onPress={() => router.back()} style={styles.backbutton}>
          <AntDesign
            name="left"
            size={24}
            color={theme === "dark" ? "#000" : "#fff"}
          />
        </Pressable>

        <KeyboardAvoidingView
          behavior="padding"
          style={styles.keyboardContainer}
          keyboardVerticalOffset={30}
        >
          <View
            style={[
              styles.contentCard,
              {
                backgroundColor:
                  theme === "dark"
                    ? "rgba(34,34,34,0.95)"
                    : "rgba(255,255,255,0.95)",
              },
            ]}
          >
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme === "dark" ? "#333" : "#fff",
                  color: theme === "dark" ? "#fff" : "#000",
                },
              ]}
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor={theme === "dark" ? "#aaa" : "#999"}
              keyboardType="default"
              autoCapitalize="words"
            />
            <TextInput
              style={[
                styles.textArea,
                {
                  backgroundColor: theme === "dark" ? "#333" : "#fff",
                  color: theme === "dark" ? "#fff" : "#000",
                },
              ]}
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              multiline={true}
              numberOfLines={4}
              placeholderTextColor={theme === "dark" ? "#aaa" : "#999"}
              textAlignVertical="top"
            />
            <Pressable
              style={({ pressed }) => [
                styles.saveButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={handleSave}
            >
              <AntDesign
                name="save"
                size={20}
                color="#fff"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Edit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  ImageBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  contentCard: {
    width: "98%",
    height: "90%",
    marginTop: "50%",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    height: 50,
    borderRadius: 10,
    padding: 15,
    fontSize: 26,
    marginBottom: 15,
    textAlign: "left",
    width: "100%",
  },
  textArea: {
    height: "60%",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    textAlignVertical: "top",
    width: "100%",
    marginBottom: 20,
  },
  saveButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  backbutton: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    alignItems: "center",
    justifyContent: "center",
    top: 20,
    left: 20,
    shadowColor: "#000",
    zIndex: 100,
  },
});
