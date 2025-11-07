import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files[]") as File[];

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadPath = path.join(process.cwd(), "public", "uploads", file.name);
      const dirPath = path.dirname(uploadPath);

      await mkdir(dirPath, { recursive: true });
      await writeFile(uploadPath, buffer);
    }

    return NextResponse.json({ message: "Folder uploaded successfully!" });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
