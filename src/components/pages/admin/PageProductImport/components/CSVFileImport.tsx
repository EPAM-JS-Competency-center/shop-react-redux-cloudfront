import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type CSVFileImportProps = {
  url: string;
  title: string;
};

export default function CSVFileImport({ url, title }: CSVFileImportProps) {
  const [file, setFile] = React.useState<File>();

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  };

  const removeFile = () => {
    setFile(undefined);
  };

  const uploadFile = async () => {
    if (!file) return;

    const authorization_token = localStorage.getItem("authorization_token");
    const headers: Record<string, string> = {};
    if (authorization_token) {
      headers["Authorization"] = `Basic ${authorization_token}`;
    }

    const response = await fetch(
      `${url}?name=${encodeURIComponent(file.name)}`,
      { method: "GET", headers }
    );

    if (response.status === 401) {
      alert("Unauthorized: Authorization header is missing or invalid.");
      return;
    }
    if (response.status === 403) {
      alert("Forbidden: You do not have permission to import files.");
      return;
    }
    if (!response.ok) {
      alert(`Error: ${response.statusText}`);
      return;
    }

    const signedUrl = await response.text();
    await fetch(signedUrl, { method: "PUT", body: file });
    setFile(undefined);
    alert("File uploaded successfully!");
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {!file ? (
        <input type="file" onChange={onFileChange} />
      ) : (
        <div>
          <button onClick={removeFile}>Remove file</button>
          <button onClick={uploadFile}>Upload file</button>
        </div>
      )}
    </Box>
  );
}
