import { useState } from 'react';
import { uploadService } from '../../services/uploadService';
import { Camera, Loader } from 'lucide-react';

export default function AvatarUpload({ currentAvatar, onAvatarChange }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentAvatar);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate image type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload
    setUploading(true);
    try {
      const result = await uploadService.uploadAvatar(file);
      onAvatarChange(result.url);
    } catch (error) {
      console.error('Avatar upload failed:', error);
      alert('Failed to upload avatar');
      setPreview(currentAvatar);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="relative inline-block">
      <div className="relative group">
        <img
          src={preview || '/default-avatar.png'}
          alt="Avatar"
          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
        />
        <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
          {uploading ? (
            <Loader className="w-6 h-6 text-white animate-spin" />
          ) : (
            <Camera className="w-6 h-6 text-white" />
          )}
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleAvatarChange}
            disabled={uploading}
          />
        </label>
      </div>
      {uploading && <p className="text-xs text-center mt-1">Uploading...</p>}
    </div>
  );
}