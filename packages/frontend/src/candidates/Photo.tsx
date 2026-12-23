import { useEffect, useState } from 'react';
import { Avatar, Button, Upload, message } from 'antd';
export default function Photo({ src, select }: { src?: string; select: (file: File) => void }) {
  const [preview, setPreview] = useState<string>();
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  return (
    <div className="identity">
      <Avatar size={58} src={preview || src}>
        AFC
      </Avatar>
      <Upload
        accept="image/jpeg,image/png"
        showUploadList={false}
        beforeUpload={(file) => {
          if (!['image/jpeg', 'image/png'].includes(file.type) || file.size >= 2 * 1024 * 1024)
            message.error('JPG ou PNG de moins de 2 Mo requis.');
          else {
            setPreview(URL.createObjectURL(file));
            select(file);
          }
          return false;
        }}
      >
        <Button>Choisir une photo</Button>
      </Upload>
    </div>
  );
}
