import { ApiError } from "../utils/ApiError.js";

export async function convertDocumentWithConvertApi(fileBuffer, filename, fromFormat, toFormat) {
  const secret = process.env.CONVERTAPI_SECRET;
  if (!secret) {
    throw new ApiError(
      503,
      "CONVERTAPI_SECRET is not configured in backend/.env. Add your ConvertAPI secret to enable Word ↔ PDF conversion.",
      "CONVERTAPI_UNCONFIGURED"
    );
  }

  const formData = new FormData();
  formData.append("File", new Blob([fileBuffer]), filename);
  formData.append("StoreFile", "true");

  const endpoint = `https://v2.convertapi.com/convert/${fromFormat}/to/${toFormat}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new ApiError(502, `ConvertAPI error (${response.status}): ${errText}`, "CONVERTAPI_ERROR");
  }

  const data = await response.json();
  const convertedFile = data?.Files?.[0];
  if (!convertedFile?.Url) {
    throw new ApiError(502, "ConvertAPI did not return a converted file URL.", "CONVERTAPI_EMPTY");
  }

  return {
    url: convertedFile.Url,
    fileName: convertedFile.FileName || `${filename.replace(/\.[^/.]+$/, "")}.${toFormat}`,
    fileSize: convertedFile.FileSize || 0,
  };
}
