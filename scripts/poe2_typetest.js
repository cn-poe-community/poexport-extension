import fs from "fs";
import path from "path";

// Generate type-test for each JSON file in the list
{
  const entries = [
    {
      json: "utils/poe_api/poe2/__tests__/wg/get_equipments.json",
      type: "GetEquipmentsResult",
      typeFile: "../../wg.js",
    },
    {
      json: "utils/poe_api/poe2/__tests__/wg/get_jewels.json",
      type: "GetJewelsResult",
      typeFile: "../../wg.js",
    },
    {
      json: "utils/poe_api/poe2/__tests__/wg/get_role_info.json",
      type: "GetRoleInfoResult",
      typeFile: "../../wg.js",
    },
    {
      json: "utils/poe_api/poe2/__tests__/wg/get_skills.json",
      type: "GetSkillsResult",
      typeFile: "../../wg.js",
    },
    {
      json: "utils/poe_api/poe2/__tests__/wg/get_talent_tree.json",
      type: "GetTalentTreeResult",
      typeFile: "../../wg.js",
    },
    {
      json: "utils/poe_api/poe2/__tests__/trade/fetch_result.json",
      type: "FetchResult",
      typeFile: "../../trade.js",
    },
  ];

  for (const entry of entries) {
    const jsonPath = entry.json;
    const jsonContent = fs.readFileSync(jsonPath, "utf-8");
    const jsonBasename = path.basename(jsonPath, ".json");
    const jsonDir = path.dirname(jsonPath);
    const tsFilename = `_${jsonBasename}.type-test.ts`;
    const tsPath = path.join(entry.tsDir ? entry.tsDir : jsonDir, tsFilename);
    const typeImportPath = entry.typeFile;

    const typeName = entry.type;

    if (fs.existsSync(tsPath)) {
      const jsonStat = fs.statSync(jsonPath);
      const tsStat = fs.statSync(tsPath);
      if (tsStat.mtimeMs >= jsonStat.mtimeMs) {
        console.log(`Skipped (up to date): ${tsPath}`);
        continue;
      }
    }

    const tsContent =
      `import type { ${typeName} } from "${typeImportPath}";` +
      `\n\nconst _checked: ${typeName} = ${jsonContent};\n`;

    fs.writeFileSync(tsPath, tsContent, "utf-8");
    console.log(`Generated: ${tsPath}`);
  }
}

// Generate type-test for jewel_data in GetJewelsResult parsed as JewelDetail[]
{
  const jsonPath = "utils/poe_api/poe2/__tests__/wg/get_jewels.json";
  const jsonContent = fs.readFileSync(jsonPath, "utf-8");
  const parsed = JSON.parse(jsonContent);
  const jewelData = parsed.jewel_data ? JSON.parse(parsed.jewel_data) : [];
  const tsDir = "utils/poe_api/poe2/__tests__/wg";
  const tsFilename = "_jewel_details.type-test.ts";
  const tsPath = path.join(tsDir, tsFilename);
  const typeImportPath = "../../wg.js";
  const typeName = "JewelDetail";

  const generate = () => {
    if (fs.existsSync(tsPath)) {
      const jsonStat = fs.statSync(jsonPath);
      const tsStat = fs.statSync(tsPath);
      if (tsStat.mtimeMs >= jsonStat.mtimeMs) {
        console.log(`Skipped (up to date): ${tsPath}`);
        return;
      }
      const tsContent =
        `import type { ${typeName} } from "${typeImportPath}";` +
        `\n\nconst _checked: ${typeName}[] = ${JSON.stringify(jewelData, null, 4)};\n`;
      fs.writeFileSync(tsPath, tsContent, "utf-8");
      console.log(`Generated: ${tsPath}`);
    }
  };
  generate();
}
