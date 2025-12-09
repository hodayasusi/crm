// Example: Call a backend endpoint to send email
export async function SendEmail({ to, subject, body }) {
  const res = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, subject, body }),
  });

  if (!res.ok) {
    throw new Error(`Email send failed: ${res.status}`);
  }

  return await res.json();
}

// Example: Upload file to your backend (can be replaced with cloud storage)
export async function UploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Upload failed: ${res.status}`);
  }

  return await res.json();
}

// Simulate LLM (AI) response (like InvokeLLM)
export async function InvokeLLM(prompt) {
  // Replace this with OpenAI, Azure, or custom LLM endpoint
  const res = await fetch('/api/invoke-llm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    throw new Error(`LLM failed: ${res.status}`);
  }

  return await res.json();
}

// Example: Image generation (mock or stable diffusion)
export async function GenerateImage(prompt) {
  // Replace this with image-generation backend
  const res = await fetch('/api/generate-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    throw new Error(`Image generation failed: ${res.status}`);
  }

  return await res.json();
}

// Example: Extract data from uploaded document
export async function ExtractDataFromUploadedFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/extract-data', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Data extraction failed: ${res.status}`);
  }

  return await res.json();
}

// Optional: bundle Core for convenience (like before)
export const Core = {
  SendEmail,
  UploadFile,
  InvokeLLM,
  GenerateImage,
  ExtractDataFromUploadedFile,
};
