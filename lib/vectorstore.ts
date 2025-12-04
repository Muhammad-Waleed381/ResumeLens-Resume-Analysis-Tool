import { Document } from "@langchain/core/documents";
import { Embeddings } from "@langchain/core/embeddings";
import { VectorStore } from "@langchain/core/vectorstores";

interface VectorDoc {
  document: Document;
  embedding: number[];
}

export class SimpleMemoryVectorStore extends VectorStore {
  private vectors: VectorDoc[] = [];

  constructor(embeddings: Embeddings) {
    super(embeddings, {});
  }

  _vectorstoreType(): string {
    return "simple_memory";
  }

  async addVectors(vectors: number[][], documents: Document[]): Promise<void> {
    for (let i = 0; i < vectors.length; i++) {
      this.vectors.push({
        document: documents[i],
        embedding: vectors[i],
      });
    }
  }

  async addDocuments(documents: Document[]): Promise<void> {
    const texts = documents.map((d) => d.pageContent);
    const embeddings = await this.embeddings.embedDocuments(texts);
    await this.addVectors(embeddings, documents);
  }

  async similaritySearchVectorWithScore(
    query: number[],
    k: number
  ): Promise<[Document, number][]> {
    const results: { doc: Document; score: number }[] = [];

    for (const vec of this.vectors) {
      const score = this.cosineSimilarity(query, vec.embedding);
      results.push({ doc: vec.document, score });
    }

    results.sort((a, b) => b.score - a.score);

    return results.slice(0, k).map((r) => [r.doc, r.score]);
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  static async fromDocuments(
    docs: Document[],
    embeddings: Embeddings
  ): Promise<SimpleMemoryVectorStore> {
    const store = new SimpleMemoryVectorStore(embeddings);
    await store.addDocuments(docs);
    return store;
  }
}
