// Shared by every `/pdf` endpoint. Content-Type and Content-Disposition are set
// by `PdfGeneratorService` through `StreamableFile`.
export const PDF_CACHE_CONTROL = 'private, max-age=300';
