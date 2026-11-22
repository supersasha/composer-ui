import fs from "node:fs";
import path from "node:path";
import * as tsj from "ts-json-schema-generator";

const config = {
  path: "app/json-types/**/*.ts",
  //tsconfig: "tsconfig.json",
  //expose: "export", // брать только экспортируемые типы
  //topRef: false,    // корневой тип сразу описывается в корне файла, без лишнего $ref
};

const outDir = "app/json-types/gen";
fs.mkdirSync(outDir, { recursive: true });

// 1. Один раз парсим проект и создаём генератор
const generator = tsj.createGenerator(config);

// 2. Список типов (можно задать вручную или получить все из общей схемы)
const allDefinitions = generator.createSchema("*").definitions || {};
const targetTypes = Object.keys(allDefinitions); // или ['User', 'Product']


// 3. Генерируем отдельный файл для каждого типа
for (const typeName of targetTypes) {
  const schema = generator.createSchema(typeName);
  const props = schema.definitions[typeName].properties;
  if (props) {
    props.$schema = { type: 'string' };
  } else {
    schema.definitions[typeName].properties = { $schema: { type: 'string' } };
  }
  const filePath = path.join(outDir, `${typeName}.schema.json`);
  fs.writeFileSync(filePath, JSON.stringify(schema, null, 2));
  console.log(`Generated: ${filePath}`);
}

