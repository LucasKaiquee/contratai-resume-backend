import { optimizeResume  } from "../services/ai.services.js";
import { renderTemplate } from "../services/template.service.js";
import { generatePDF } from "../services/pdf.service.js";

export const generateResume = async (req, res) => {
  try {
    const baseResume = req.body;

    const optimizedResume = await optimizeResume(baseResume);

    const html = await renderTemplate(
      optimizedResume.template_type || "standard",
      optimizedResume
    );
    
    const pdfBuffer = await generatePDF(html);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=curriculo.pdf"
    });

    res.send(pdfBuffer);

  } catch (error) {
    console.error("Erro ao gerar currículo:", error);
    res.status(500).json({ error: "Erro ao gerar currículo" });
  }
};