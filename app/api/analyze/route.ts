import { NextRequest, NextResponse } from "next/server";
import { parsePDF } from "@/lib/pdf";
import { createVectorStore, getLLM } from "@/lib/langchain";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;
    const jobDescription = formData.get("jobDescription") as string;

    if (!file || !jobDescription) {
      return NextResponse.json(
        { error: "Resume and Job Description are required" },
        { status: 400 }
      );
    }

    // 1. Parse Resume
    const buffer = Buffer.from(await file.arrayBuffer());
    const resumeText = await parsePDF(buffer);

    // 2. Create Vector Store & Retriever
    const vectorStore = await createVectorStore(resumeText);
    const retriever = vectorStore.asRetriever();

    // 3. RAG Retrieval
    const relevantDocs = await retriever.invoke(jobDescription);
    const context = relevantDocs.map((doc) => doc.pageContent).join("\n\n");

    // 4. LLM Analysis
    const llm = getLLM();
    
    const template = `
    You are an expert Resume Analyzer. Analyze the following resume context against the job description.
    
    Job Description:
    {jobDescription}
    
    Resume Context:
    {context}
    
    Provide a detailed analysis in JSON format with the following keys:
    - matchPercentage: number (0-100)
    - missingSkills: string[]
    - strengths: string[]
    - recommendations: string[]
    - interviewQuestions: string[] (3-5 potential interview questions based on the resume and job description)
    
    Output ONLY valid JSON.
    `;

    const prompt = PromptTemplate.fromTemplate(template);
    const outputParser = new StringOutputParser();

    const chain = RunnableSequence.from([
      prompt,
      llm,
      outputParser
    ]);

    const result = await chain.invoke({
      jobDescription,
      context
    });

    // Clean up result to ensure JSON
    const jsonString = result.replace(/```json|```/g, "").trim();
    const analysis = JSON.parse(jsonString);

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume" },
      { status: 500 }
    );
  }
}
