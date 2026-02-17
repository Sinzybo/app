import { Text, View, Pressable } from "react-native";
import { useRecording } from "./hooks/useRecording";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

export function Home() {
  const todos = useQuery(api.todos.list);

  const { timer, handlePress, isRecording } = useRecording();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "lightblue",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable
        style={{
          borderWidth: 2,
          borderColor: "white",
          padding: 10,
          borderRadius: 20,
        }}
        onPress={handlePress}
      >
        {!isRecording ? (
          <Text>Start Recording</Text>
        ) : (
          <Text>Stop Recording</Text>
        )}
      </Pressable>
      <View
        style={{
          marginTop: 30,
          width: 280,
          height: 56,
          borderWidth: 2,
          borderColor: "white",
          borderRadius: 28,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          {[
            20, 35, 25, 40, 30, 35, 20, 20, 35, 25, 40, 30, 35, 20, 20, 35, 25,
            40, 30, 35, 20, 20, 35, 25, 40, 30, 35, 20,
          ].map((height, index) => (
            <View
              key={index}
              style={{
                width: 3,
                height: height,
                backgroundColor: "white",
                borderRadius: 2,
              }}
            />
          ))}
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Text style={{ color: "white", fontSize: 14, fontWeight: "bold" }}>
            {timer}
          </Text>
          <View
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: "red",
            }}
          />
        </View>
      </View>
      {todos && todos.length > 0 && (
        <View style={{ marginTop: 30, width: 280, gap: 8 }}>
          {todos.map((todo) => (
            <View
              key={todo._id}
              style={{
                backgroundColor: "white",
                borderRadius: 12,
                padding: 12,
                opacity: todo.completed ? 0.5 : 1,
              }}
            >
              <Text style={{ fontWeight: "bold", fontSize: 15 }}>
                {todo.title}
              </Text>
              <Text style={{ fontSize: 13, color: "#555", marginTop: 2 }}>
                {todo.description}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
