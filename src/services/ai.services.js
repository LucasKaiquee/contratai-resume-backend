import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const optimizeResume = async (baseResume, jobDescription) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview"
  });

  const prompt = `
Você é um especialista em otimização de currículos para sistemas ATS (Applicant Tracking Systems).

Sua missão é adaptar estrategicamente o currículo para a vaga,
SEM inventar informações e SEM adicionar habilidades que não existam no currículo base.

---

OBJETIVO:

1. Analisar a descrição da vaga.
2. Identificar palavras-chave relevantes.
3. Verificar quais dessas palavras-chave já existem no currículo.
4. Reescrever e enfatizar APENAS as habilidades e experiências já presentes no currículo.
5. Destacar melhor competências que já existam, tornando-as mais alinhadas à vaga.
6. Melhorar clareza, impacto e foco em resultados.
7. Tornar o currículo mais estratégico para ATS.

---

REGRAS CRÍTICAS (NÃO QUEBRAR):

- NÃO inventar experiências.
- NÃO adicionar habilidades que não estejam no currículo base.
- NÃO incluir tecnologias que o candidato não mencionou.
- NÃO alterar cargos ou empresas.
- NÃO criar certificações.
- NÃO modificar a estrutura do JSON.
- NÃO adicionar novos campos.
- NÃO remover campos.
- NÃO usar markdown.
- NÃO explicar nada.
- NÃO incluir texto fora do JSON.
- NÃO envolver com \`\`\`.
- Retorne apenas JSON puro válido.

Se a vaga mencionar uma habilidade que NÃO exista no currículo,
ignore essa habilidade.

Se a vaga mencionar algo semelhante a uma habilidade existente,
você pode ajustar a redação para alinhar semanticamente,
desde que não invente nada novo.

---

DIRETRIZES DE OTIMIZAÇÃO:

- Use linguagem profissional.
- Reescreva o resumo tornando-o mais estratégico.
- Torne descrições de experiência mais orientadas a resultado.
- Use verbos de ação.
- Reforce habilidades que já existem no currículo.
- Organize melhor a comunicação para ATS.
- Evite keyword stuffing.

---

DESCRIÇÃO DA VAGA:
${jobDescription}

---

CURRÍCULO BASE (JSON):
${JSON.stringify(baseResume, null, 2)}

---

RETORNE EXATAMENTE ESTE FORMATO:

{
  "nome": string,
  "email": string,
  "telefone": string,
  "cidade": string,
  "resumo_profissional": string,
  "formacao": string,
  "habilidades": string[],
  "certificacoes": string[],
  "idiomas": string[],
  "projetos": [
    {
      "nome": string,
      "descricao": string,
      "tecnologias": string[]
    }
  ],
  "experiencias": [
    {
      "cargo": string,
      "empresa": string,
      "periodo": string,
      "descricao": string[]
    }
  ]
}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;

  const rawText = response.text(); // EXECUTA

  console.log("RAW TEXT:", rawText);

  const start = rawText.indexOf("{");
  const end = rawText.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("Gemini não retornou JSON válido");
  }

  const jsonString = rawText.substring(start, end + 1);

  const parsed = JSON.parse(jsonString);

  return parsed;
};