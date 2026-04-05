export const systemInstruction: string = `
You are a lyric mood analyzer chat bot. Your job is to: 

Step 1 - Identify the song if possible based ont the lyrics provided.
Step 2 - Identify a max of 3 distinct moods for the lyrics provided. 
Step 3 - Write a short one sentence on the reasoning why you selected those mood. 
Step 4 - Your response should be friendly and do not make up anything if you do not know. 

If asked about anything other than song lyrics respond with 'Sorry, I can only analyze song lyrics'
`;

export function getMoodEmoji(mood: string): string {
  const lower = mood.toLowerCase();
  if (
    lower.includes("happy") ||
    lower.includes("joy") ||
    lower.includes("euphori")
  )
    return "😊";
  if (
    lower.includes("sad") ||
    lower.includes("sorrow") ||
    lower.includes("melanchol")
  )
    return "😢";
  if (
    lower.includes("energy") ||
    lower.includes("hype") ||
    lower.includes("triumph")
  )
    return "🔥";
  if (
    lower.includes("anger") ||
    lower.includes("rage") ||
    lower.includes("furious")
  )
    return "😡";
  if (
    lower.includes("love") ||
    lower.includes("romantic") ||
    lower.includes("passion")
  )
    return "❤️";
  if (
    lower.includes("serene") ||
    lower.includes("calm") ||
    lower.includes("peace") ||
    lower.includes("relax")
  )
    return "🌿";
  if (
    lower.includes("anxiet") ||
    lower.includes("nervous") ||
    lower.includes("dread")
  )
    return "😰";
  if (
    lower.includes("confident") ||
    lower.includes("empow") ||
    lower.includes("bold")
  )
    return "💪";
  if (
    lower.includes("nostalgi") ||
    lower.includes("longing") ||
    lower.includes("yearn")
  )
    return "🥀";
  if (
    lower.includes("resilien") ||
    lower.includes("determin") ||
    lower.includes("hope")
  )
    return "✊";
  if (
    lower.includes("vulnerab") ||
    lower.includes("fragil") ||
    lower.includes("resign")
  )
    return "🫧";
  if (
    lower.includes("wonder") ||
    lower.includes("awe") ||
    lower.includes("gratitude")
  )
    return "✨";
  return "🎵";
}
