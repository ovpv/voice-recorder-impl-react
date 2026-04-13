export async function postTranscribe(audio: Blob): Promise<string> {
  const formData = new FormData();
  formData.append("audio", audio, "recording.wav");

  const res = await fetch("/api/transcribe", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    throw new Error(`Transcribe request failed: ${res.status}`);
  }
  const data = (await res.json()) as { transcription: string };
  return data.transcription;
}
