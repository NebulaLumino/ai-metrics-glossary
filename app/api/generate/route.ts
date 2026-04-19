import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { metrics } = await request.json();
  if (!metrics) return Response.json({ error: "Metrics required" }, { status: 400 });

  const systemPrompt = `You are an expert data strategist specializing in business metrics and KPIs. Return ONLY valid JSON: {
  "overview": {"totalMetrics": number, "categories": ["cat1"], "coverageScore": number},
  "metrics": [{"term": "string", "category": "string", "definition": "string", "formula": "string", "unit": "string", "frequency": "string", "source": "string", "context": "string", "benchmarks": {"good": number, "industryAvg": number, "warning": number}, "relatedMetrics": ["m1", "m2"]}],
  "categoryGroups": [{"category": "string", "metricCount": number, "description": "string", "keyMetric": "string"}],
  "dependencies": [{"metric": "string", "dependsOn": ["m1"], "derivedFrom": "string"}],
  "missingDefinitions": ["metric1", "metric2"],
  "gaps": ["gap1", "gap2"]
}`;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: `Build a comprehensive glossary for these business metrics:\n\n${metrics}` },
  ];

  const apiKey = process.env.OPENAI_API_KEY;
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: "deepseek-chat", messages, temperature: 0.2 }),
  });

  if (!response.ok) return Response.json({ error: await response.text() }, { status: response.status });
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "";
  try {
    return Response.json(JSON.parse(content));
  } catch {
    return Response.json({ raw: content });
  }
}
