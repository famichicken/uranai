// =============================================================================
// TENARAI Palm Reading App - Image Processing Utilities
// =============================================================================

import * as ImageManipulator from 'expo-image-manipulator';

/** Default max width used when resizing palm images for cost optimization. */
const DEFAULT_MAX_WIDTH = 1024;

/**
 * Resize an image to fit within a maximum width while preserving aspect ratio.
 *
 * @param uri - Local URI of the source image.
 * @param maxWidth - Maximum width in pixels (default 1024).
 * @returns URI of the resized image.
 */
export async function resizeImage(
  uri: string,
  maxWidth: number = DEFAULT_MAX_WIDTH,
): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: maxWidth } }],
    { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG },
  );
  return result.uri;
}

/**
 * Read an image file and return its contents as a Base64-encoded string.
 *
 * @param uri - Local URI of the image.
 * @returns Base64-encoded string of the image data.
 */
export async function convertToBase64(uri: string): Promise<string> {
  // Re-save the image via manipulator with base64 output
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [],
    { base64: true, format: ImageManipulator.SaveFormat.JPEG },
  );
  return result.base64 ?? '';
}
