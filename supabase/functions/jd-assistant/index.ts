import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { action, context, messages, section_key } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const { role_title, org, dept, location, experience_level, employment_type, skills, budget_band, sections } = context || {};

    const contextBlock = `
Role: ${role_title || "Not specified"}
Organization: ${org || "Not specified"}
Department: ${dept || "Not specified"}
Location: ${location || "Not specified"}
Experience Level: ${experience_level || "Not specified"}
Employment Type: ${employment_type || "Not specified"}
Skills: ${skills?.join(", ") || "Not specified"}
Budget Band: ${budget_band || "Not specified"}
Current JD Sections:
${(sections || []).map((s: any) => `### ${s.title}\n${s.content || "(empty)"}`).join("\n\n")}
`;

    let systemPrompt = "";
    let userPrompt = "";

    switch (action) {
      case "generate_jd":
        systemPrompt = `You are an expert HR consultant specializing in job description writing. Generate professional, inclusive, and comprehensive job descriptions. Always return valid JSON.`;
        userPrompt = `Generate a complete job description for the following role. Return a JSON array of sections, each with "key", "title", and "content" fields.

Required sections: summary, responsibilities, required_skills, nice_to_have, tech_stack, soft_skills, kpis, education

Context:
${contextBlock}

Return ONLY the JSON array, no markdown fences.`;
        break;

      case "regenerate_section":
        systemPrompt = `You are an expert HR consultant. Regenerate only the requested section of a job description. Return only the new content text, not JSON.`;
        userPrompt = `Regenerate the "${section_key}" section for this role. Return only the text content.

Context:
${contextBlock}`;
        break;

      case "improve_jd":
        systemPrompt = `You are an expert HR consultant. Review the JD and suggest specific improvements. Return a JSON array of objects with "section_key", "suggestion", and "improved_content" fields.`;
        userPrompt = `Review this JD and provide specific improvements for each section that needs it. Return ONLY a JSON array.

Context:
${contextBlock}

Return ONLY the JSON array, no markdown fences.`;
        break;

      case "suggest_skills":
        systemPrompt = `You are an expert HR consultant. Generate a categorized skill list with weights. Return valid JSON.`;
        userPrompt = `Generate a skill list for this role grouped into "Core Tech", "Domain", and "Soft Skills". Each skill should have: skill_name, category, weight (1-10), is_must_have (boolean), min_years (number or null).

Context:
${contextBlock}

Return ONLY a JSON array, no markdown fences.`;
        break;

      case "bias_check":
        systemPrompt = `You are a diversity and inclusion expert. Scan the JD for biased or non-inclusive language. Return a JSON object with "flagged_words" (array of {word, suggestion, reason}) and "overall_score" (0-100, 100 = no bias).`;
        userPrompt = `Scan this JD for biased or non-inclusive language.

Context:
${contextBlock}

Return ONLY JSON, no markdown fences.`;
        break;

      case "chat":
        systemPrompt = `You are a JD Assistant for Requirement Owners. You help write, improve, and refine job descriptions. You have the current JD context. Be concise and actionable. If you suggest changes to specific sections, clearly state which section and what the new content should be. Format responses in markdown.`;
        userPrompt = ""; // messages will be used directly
        break;

      default:
        return new Response(JSON.stringify({ error: "Unknown action" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }

    const aiMessages: any[] = [
      { role: "system", content: systemPrompt + (action === "chat" ? `\n\nCurrent JD Context:\n${contextBlock}` : "") },
    ];

    if (action === "chat" && messages) {
      aiMessages.push(...messages);
    } else {
      aiMessages.push({ role: "user", content: userPrompt });
    }

    const isStreaming = action === "chat";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: aiMessages,
        stream: isStreaming,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (isStreaming) {
      return new Response(response.body, {
        headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    return new Response(JSON.stringify({ result: content }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("jd-assistant error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
