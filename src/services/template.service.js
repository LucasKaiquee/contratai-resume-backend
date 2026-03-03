import ejs from "ejs";
import fs from "fs";
import path from "path";

export const renderTemplate = async (templateType, data) => {
  const templatePath = path.join(
    process.cwd(),
    "src",
    "templates",
    templateType === "tech" ? "tech.html" : "standard.html"
  );

  const template = fs.readFileSync(templatePath, "utf-8");

  return ejs.render(template, data);
};