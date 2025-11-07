import path from "path"
import fs from "fs/promises"
import FileClient from "./comp";

export default async function FilesPage() {
    const files = await fs.readdir(path.join(process.cwd(), 'public', 'files'));
    return (
        <FileClient files={files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))} />
    )
}