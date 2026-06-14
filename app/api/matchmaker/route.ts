import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Candidate from '@/models/Candidate'
import { generateEmbedding } from '@/lib/embeddings'

export const revalidate = 0
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    const { query } = await request.json()

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 })
    }

    // Generate embedding for the student's input
    const queryEmbedding = await generateEmbedding(query)

    // Use MongoDB aggregation pipeline with $vectorSearch
    const results = await Candidate.aggregate([
      {
        $vectorSearch: {
          index: 'candidate_vector_index',
          path: 'embedding',
          queryVector: queryEmbedding,
          numCandidates: 10,
          limit: 3,
        }
      },
      {
        $project: {
          _id: 1,
          name: 1,
          photo_url: 1,
          category: 1,
          department: 1,
          hobbies: 1,
          score: { $meta: 'vectorSearchScore' }
        }
      }
    ])

    const processedResults = results.map((result: any) => ({
      ...result,
      _id: String(result._id)
    }))

    return NextResponse.json(processedResults, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
