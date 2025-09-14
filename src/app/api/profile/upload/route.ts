import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    // reuse the project's auth helper which returns the session
    const session = await auth();
    // console.log('Upload session check:', { session: !!session, user: !!session?.user, id: session?.user?.id });

    if (!session?.user?.id) {
      // console.log('No session or user ID, returning 401');
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const data = await request.formData();
    // accept either 'file' (client uses this) or 'image' (older naming)
    const fileRaw = data.get("file") ?? data.get("image");
    const file: File | null = (fileRaw as unknown) as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary
    const uploadResponse = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: "auto",
          folder: "sonar-ai", // Organize uploads in a folder
          public_id: `${session.user.id}_${Date.now()}`,
          transformation: [
            { width: 1080, height: 1080, crop: "limit" },
            { quality: "auto" },
            { fetch_format: "auto" }
          ]
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      ).end(buffer);
    });

    const result = uploadResponse as any;
    console.log('Cloudinary upload result:', result);

    return NextResponse.json({ 
      url: result.secure_url,
      imageUrl: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height
    });
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    const message = (error as any)?.message || String(error);
    const body: any = { error: "Failed to upload image" };
    if (process.env.NODE_ENV !== 'production') body.details = message;
    return NextResponse.json(body, { status: 500 });
  }
}
