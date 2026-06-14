import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  })
  return response.data[0].embedding
}

export function combineCandidateText(candidate: {
  bio: string
  hobbies: string
  talents: string
  department: string
  name: string
  category: string
}): string {
  return `Candidate ${candidate.name} (${candidate.category}) studying ${candidate.department}. Bio: ${candidate.bio}. Hobbies: ${candidate.hobbies}. Talents: ${candidate.talents}`
}
