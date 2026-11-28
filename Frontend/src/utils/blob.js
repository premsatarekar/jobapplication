// Blob → file download
export const saveBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob); // temporary URL: blob:http://localhost:5173/...
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click(); // download trigger
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // memory free
};

// Blob → preview ke liye URL (iframe me lagega)
// Caller ki zimmedari hai ki band hone pe revokeBlobUrl kare
export const createPdfUrl = (blob) =>
  URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));

export const revokeBlobUrl = (url) => url && URL.revokeObjectURL(url);