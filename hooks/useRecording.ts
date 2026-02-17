import { Audio } from "expo-av";
import { Recording } from "expo-av/build/Audio";
import { useRef, useState } from "react";
import * as FileSystem from "expo-file-system/legacy";

export function useRecording() {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(0);
  const recordingRef = useRef<null | Recording>(null);
  const intervalRef = useRef<any>(null);
  async function handlePress() {
    const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

    console.log(await Audio.requestPermissionsAsync());

    if (!isRecording) {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      const id: any = setInterval(async () => {
        setTimer((prev) => prev + 1);
      }, 1000);
      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
      );
      await recording.startAsync();
      intervalRef.current = id;
      recordingRef.current = recording;
      setIsRecording(true);
    } else if (recordingRef.current) {
      clearInterval(intervalRef.current);
      setTimer(0);
      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      if (!uri) return;

      console.log(uri);

      try {
        const base64 = await FileSystem.readAsStringAsync(uri, {
          encoding: "base64",
        });
        console.log("base64 length:", base64.length);

        const response = await fetch(
          `http://192.168.0.104:3000/transcribe`, 
        {method: 'POST', body: JSON.stringify({
          audio:  base64,
          mimeType: "audio/m4a" 
        })});

        const result = await response.json();
        console.log(result)
        console.log(JSON.stringify(result, null, 2));
      } catch (error) {
        console.log("error:", error);
      }

      setIsRecording(false);
    }
  }
  return {isRecording, timer, handlePress}
}
