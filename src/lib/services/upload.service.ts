export interface UploadResult {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
}

export class UploadService {
  /**
   * Upload an image buffer or base64 data to Cloudinary
   */
  static async uploadImage(base64Data: string): Promise<UploadResult> {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error(
        "Cloudinary configuration missing. Please provide CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
      );
    }

    const timestamp = Math.round(new Date().getTime() / 1000);
    // Simple direct upload endpoint with signed auth or preset
    const formData = new URLSearchParams();
    formData.append("file", base64Data);
    formData.append("timestamp", timestamp.toString());
    formData.append("api_key", apiKey);

    // Call Cloudinary REST API
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Cloudinary upload failed: ${err}`);
    }

    const data = await response.json();
    return {
      url: data.secure_url,
      publicId: data.public_id,
      width: data.width,
      height: data.height,
    };
  }
}
