import { NextRequest, NextResponse } from "next/server";
import { getSession } from "../../../../lib/auth";
import {
  createGalleryValidationUrl,
  extractGoogleDriveFolderId,
} from "../../../../lib/gallery-url";

export const dynamic = "force-dynamic";

interface ValidationPayload {
  success?: boolean;
  service?: string;
  route?: string;
  message?: string;
  data?: {
    folderId?: string;
    folderName?: string;
    totalYearFolders?: number;
    invalidFolders?: string[];
  };
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Sesi tidak valid. Silakan login ulang." },
      { status: 401 },
    );
  }

  let body: { gdriveLink?: unknown; scriptGallery?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Data pengujian tidak valid." },
      { status: 400 },
    );
  }

  const gdriveLink =
    typeof body.gdriveLink === "string" ? body.gdriveLink.trim() : "";
  const scriptGallery =
    typeof body.scriptGallery === "string" ? body.scriptGallery.trim() : "";
  const expectedFolderId = extractGoogleDriveFolderId(gdriveLink);
  const validationUrl = createGalleryValidationUrl(scriptGallery);

  if (!expectedFolderId) {
    return NextResponse.json(
      { success: false, message: "Link folder Google Drive tidak valid." },
      { status: 400 },
    );
  }

  if (!validationUrl) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Gunakan URL Web app Google Apps Script yang berakhiran /exec.",
      },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(validationUrl, {
      cache: "no-store",
      redirect: "follow",
      signal: controller.signal,
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: `Apps Script merespons dengan status HTTP ${response.status}.`,
        },
        { status: 502 },
      );
    }

    let payload: ValidationPayload;

    try {
      payload = (await response.json()) as ValidationPayload;
    } catch {
      return NextResponse.json(
        {
          success: false,
          message:
            "Respons bukan JSON yang valid. Pastikan deployment dapat diakses oleh Anyone.",
        },
        { status: 502 },
      );
    }

    if (
      payload.service !== "zaid-bin-tsabit-gallery" ||
      payload.route !== "validate"
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Respons tidak dikenali. Tempel kode terbaru lalu deploy sebagai versi baru.",
        },
        { status: 422 },
      );
    }

    if (!payload.success) {
      return NextResponse.json(
        {
          success: false,
          message: payload.message || "Apps Script tidak dapat mengakses folder.",
        },
        { status: 422 },
      );
    }

    if (payload.data?.folderId !== expectedFolderId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Apps Script terhubung, tetapi ID foldernya berbeda dari link Google Drive pada langkah 2.",
        },
        { status: 422 },
      );
    }

    const folderName = payload.data.folderName || "folder galeri";
    const totalYearFolders = payload.data.totalYearFolders ?? 0;
    const invalidFolders = Array.isArray(payload.data.invalidFolders)
      ? payload.data.invalidFolders
      : [];
    const warning =
      invalidFolders.length > 0
        ? ` ${invalidFolders.length} folder diabaikan karena namanya bukan format empat digit tahun.`
        : "";

    return NextResponse.json({
      success: true,
      message: `Koneksi aman dan sesuai ke “${folderName}” dengan ${totalYearFolders} folder tahun.${warning}`,
      details: {
        folderId: expectedFolderId,
        folderName,
        totalYearFolders,
        invalidFolders,
      },
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error && error.name === "AbortError";

    return NextResponse.json(
      {
        success: false,
        message: isTimeout
          ? "Apps Script tidak merespons dalam 15 detik."
          : "Tidak dapat terhubung ke Apps Script.",
      },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
