const OPENAI_BASE = "https://api.openai.com/v1";

async function getApiKey(): Promise<string> {
  return process.env.OPENAI_API_KEY || "";
}

async function callOpenAI(messages: any[], model = "gpt-4o", maxTokens = 4096) {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("OpenAI API key not configured. Set OPENAI_API_KEY in .env.local");

  const res = await fetch(`${OPENAI_BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens, temperature: 0.3 }),
  });
  if (!res.ok) throw new Error(`OpenAI API error: ${await res.text()}`);
  return (await res.json()).choices[0].message.content;
}

export async function analyzeVideoContent(title: string, transcript?: string, ocrText?: string) {
  const prompt = `You are an AI learning analyst. Analyze this video:
Title: ${title}
${transcript ? `Transcript: ${transcript.slice(0, 3000)}` : ""}
${ocrText ? `OCR Text: ${ocrText.slice(0, 1000)}` : ""}

Return JSON: {
  "oneLineSummary": "concise summary",
  "summary": "3-5 sentence summary",
  "keywords": ["kw1", "kw2"],
  "domain": "Main domain",
  "contentAnalysis": "What this video teaches",
  "keyConcepts": ["concept1"],
  "recommendedPractice": "suggested practice"
}`;
  try {
    const r = await callOpenAI([{ role: "system", content: "You are a precise video analyzer. Return valid JSON." }, { role: "user", content: prompt }]);
    return JSON.parse(r.replace(/\```json?|\```/g, "").trim());
  } catch (e) { console.error("Analysis failed:", e); return null; }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const apiKey = await getApiKey();
  const res = await fetch(`${OPENAI_BASE}/embeddings`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
    body: JSON.stringify({ model: "text-embedding-3-small", input: text }),
  });
  return (await res.json()).data[0].embedding;
}

export async function generateCourse(title: string, videos: { title: string; summary: string; keywords: string[] }[]) {
  const vList = videos.map((v,i) => `${i}. ${v.title} - ${v.summary} [${v.keywords.join(", ")}]`).join("\n");
  const prompt = `Create a course for "Learning OS". Goal: Learn "${title}"
Available videos:\n${vList}
Return JSON array of days (max 7): [{"dayNumber":1,"videoIds":[0,1],"practice":"exercise","summary":"what you'll learn"}]
Order foundational to advanced. Each day 1-2 videos.`;
  try {
    const r = await callOpenAI([{ role: "system", content: "Expert curriculum designer. Return valid JSON." }, { role: "user", content: prompt }], "gpt-4o", 4096);
    return JSON.parse(r.replace(/\```json?|\```/g, "").trim());
  } catch (e) { console.error("Course gen failed:", e); return null; }
}

export async function detectDuplicate(summary1: string, summary2: string): Promise<number> {
  try {
    const r = await callOpenAI([{ role: "system", content: "Similarity detector. Return only a number 0-1." },
      { role: "user", content: `Compare:\nA: ${summary1}\nB: ${summary2}\nSimilarity (0-1):` }], "gpt-4o-mini", 100);
    return parseFloat(r.trim());
  } catch { return 0; }
}

export async function classifyDomain(title: string, keywords: string[]) {
  const prompt = `Classify into knowledge tree. Title: ${title} Keywords: ${keywords.join(", ")}
Domains: AI Development>Python,Prompt,LLM,RAG,MCP,Agent | Photography>Composition,Lighting | Programming | Language | Fitness
Return JSON: {"domain":"Main","nodePath":["Parent","Child"]}`;
  try {
    const r = await callOpenAI([{ role: "system", content: "Content classifier. Return valid JSON." }, { role: "user", content: prompt }], "gpt-4o-mini", 500);
    return JSON.parse(r.replace(/\```json?|\```/g, "").trim());
  } catch { return { domain: "Other", nodePath: ["Other"] }; }
}

export async function searchWithAI(query: string, videos: { title: string; summary: string; keywords: string[]; id: string }[]) {
  const ctx = videos.map(v => `ID:${v.id} Title:${v.title} Summary:${v.summary} Keywords:${v.keywords.join(",")}`).join("\n---\n");
  try {
    const r = await callOpenAI([{ role: "system", content: "Search engine. Return JSON array of relevant video IDs." },
      { role: "user", content: `Query: "${query}"\nVideos:\n${ctx}\n\nReturn ["id1","id2"]` }], "gpt-4o-mini", 1000);
    return JSON.parse(r.replace(/\```json?|\```/g, "").trim());
  } catch { return []; }
}

export async function generateKnowledgeCard(analysis: { oneLineSummary: string; summary: string; keyConcepts: string[]; keywords: string[] }) {
  try {
    const r = await callOpenAI([{ role: "system", content: "Knowledge card generator. Return valid JSON." },
      { role: "user", content: `Generate card from: ${JSON.stringify(analysis)}\nReturn: {"oneLineSummary":"...","detailedSummary":"...","keyKnowledge":["..."],"keyConcepts":["..."],"recommendedPractice":"..."}` }], "gpt-4o-mini", 2000);
    return JSON.parse(r.replace(/\```json?|\```/g, "").trim());
  } catch { return null; }
}
