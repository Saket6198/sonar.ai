import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";

/**
 * Handle POST requests to upload an image for the authenticated user.
 *
 * Accepts multipart/form-data with the uploaded file provided in the `file` field (or `image` for legacy clients).
 * Requires an authenticated session with a user ID; returns 401 if the user is not authenticated.
 *
 * On success uploads the file to Cloudinary (stored under folder `sonar-ai` with a `userId_timestamp` public ID)
 * and applies transformations to limit dimensions to 1080x1080 and use automatic quality/format selection.
 *
 * Successful response (HTTP 200) JSON shape:
 * {
 *   url: string,       // secure URL of the uploaded image
 *   imageUrl: string,  // same as `url`
 *   publicId: string,  // Cloudinary public_id
 *   width: number,     // resulting image width
 *   height: number     // resulting image height
 * }
 *
 * Error responses:
 * - 401 Unauthorized: { error: "Unauthorized" } when no session/user ID is present
 * - 400 Bad Request: { error: "No file uploaded" } when no file field is provided
 * - 500 Internal Server Error: { error: "Failed to upload image", details?: string } on upload/processing failures
 *
 * @param request - NextRequest containing multipart/form-data with `file` (preferred) or `image`
 * @returns A NextResponse with JSON payload as described above
 */
export async function POST(request: NextRequest) {
  try {
    // reuse the project's auth helper which returns the session
    const session = await auth();
    console.log('Upload session check:', { session: !!session, user: !!session?.user, id: session?.user?.id });

    if (!session?.user?.id) {
      console.log('No session or user ID, returning 401');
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
