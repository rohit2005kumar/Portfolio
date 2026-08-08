import { assert } from "console";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const readFileContent=async(pathfile)=>{
    const filepath=path.join(__dirname,pathfile)
    const filecontent=await fs.readFile(filepath,"utf-8")  
  return filecontent;
}
