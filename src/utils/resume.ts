import { PROFILE } from '../data/profile';

export interface ResumeDownloadResult {
  available: boolean;
  message?: string;
}

/**
 * Checks whether /public/Mohamed_Naseef_CV.pdf is present as an actual PDF
 * before triggering download, preventing Vite's SPA HTML fallback from
 * downloading as a broken .pdf file when the resume hasn't been placed yet.
 */
export async function handleResumeDownload(): Promise<ResumeDownloadResult> {
  try {
    const response = await fetch(PROFILE.cvPath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || !contentType.toLowerCase().includes('pdf')) {
      return {
        available: false,
        message:
          'CV file not found at /public/Mohamed_Naseef_CV.pdf yet. Place your final PDF there to enable instant download.',
      };
    }

    const link = document.createElement('a');
    link.href = PROFILE.cvPath;
    link.download = PROFILE.cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return { available: true };
  } catch {
    return {
      available: false,
      message:
        'Unable to verify /public/Mohamed_Naseef_CV.pdf. Make sure your PDF file is placed in the public folder.',
    };
  }
}
