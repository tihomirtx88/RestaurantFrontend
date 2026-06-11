import React, { useState } from "react";
import { uploadImag } from "../api/upload";

type Props = {
  onUploaded: (imageUrl: string) => void;
};

function ImageUpload({ onUploaded }: Props) {
  const [preview, setPreview] = useState<string>();
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    try {
      setLoading(true);

      const imageUrl = await uploadImag(file);

      onUploaded(imageUrl);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {loading && <p>Uploading...</p>}

      {preview && <img src={preview} alt="preview" width={200} />}
      
    </div>
  );
}

export default ImageUpload;
