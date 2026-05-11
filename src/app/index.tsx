import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const data = [
  { id: 1, title: "Note 1", description: "Sample description for note 1" },
  { id: 2, title: "Note 2", description: "Sample description for note 2" },
  { id: 3, title: "Note 3", description: "Sample description for note 3" },
  { id: 4, title: "Note 4", description: "Sample description for note 4" },
];

function ListItem({ item, theme, isTablet }) {
  return (
    <View style={styles.noteitemcontainer}>
      <View
        style={[
          styles.noteitem,
          {
            backgroundColor: theme === "dark" ? "#222" : "#fff",
            width: isTablet ? "70%" : "90%",
          },
        ]}
      >
        <View style={styles.noteitemheader}>
          <Text
            style={[
              styles.noteitemtitle,
              { color: theme === "dark" ? "#fff" : "#000" },
            ]}
          >
            {item.title}
          </Text>
          <Pressable
            style={styles.noteitemedit}
            onPress={() => router.navigate("/Edit")}
          >
            <Text style={{ color: theme === "dark" ? "#fff" : "#000" }}>
              Edit
            </Text>
            <FontAwesome
              name="pencil"
              size={24}
              color={theme === "dark" ? "#fff" : "#000"}
            />
          </Pressable>
        </View>
        <Text
          style={[
            styles.noteitemdesc,
            { color: theme === "dark" ? "#ddd" : "#333" },
          ]}
        >
          {item.description}
        </Text>
      </View>
    </View>
  );
}

export default function Index() {
  const { width } = useWindowDimensions();
  const systemTheme = useColorScheme();
  const [theme, setTheme] = useState(systemTheme || "light"); // ✅ manual override
  const isTablet = width >= 768;

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme === "dark" ? "#000" : "#f5f5f5",
      }}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            { color: theme === "dark" ? "#fff" : "#000" },
          ]}
        >
          Note Karo
        </Text>
        <Pressable
          style={[
            styles.switchMode,
            { backgroundColor: theme === "dark" ? "#333" : "#fff" },
          ]}
          onPress={toggleTheme}
        >
          <FontAwesome
            name={theme === "dark" ? "sun-o" : "moon-o"}
            size={24}
            color={theme === "dark" ? "#fff" : "#000"}
          />
        </Pressable>
      </View>

      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View style={[styles.search, { width: isTablet ? "70%" : "95%" }]}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme === "dark" ? "#333" : "#fff",
                color: theme === "dark" ? "#fff" : "#000",
              },
            ]}
            placeholder="Search notes..."
            placeholderTextColor={theme === "dark" ? "#aaa" : "#555"}
          />
          <FontAwesome
            name="search"
            size={24}
            color={theme === "dark" ? "#fff" : "#000"}
            style={styles.icon}
          />
        </View>

        <FlatList
          data={data}
          renderItem={({ item }) => (
            <ListItem item={item} theme={theme} isTablet={isTablet} />
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  switchMode: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    fontFamily: "sans-serif",
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 0,
    width: "100%",
  },
  input: {
    flex: 1,
    marginVertical: 6,
    marginHorizontal: 6,

    padding: 16,
    borderRadius: 8,
    // paddingRight: 40,
  },
  icon: {
    position: "absolute",
    right: 32,
  },
  noteitem: {
    minHeight: 200,
    margin: 16,
    padding: 16,
    borderRadius: 15,
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  noteitemcontainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  noteitemheader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  noteitemtitle: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "sans-serif",
  },
  noteitemedit: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  noteitemdesc: {
    fontSize: 16,
    fontFamily: "sans-serif",
    marginTop: 16,
    fontWeight: "300",
    opacity: 0.9,
  },
});
