import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { buildFileUrl } from '@/common/utils/url.utils';

export const PhotoUpload = FileInterceptor('photo', { limits: { fileSize: 2 * 1024 * 1024 - 1 } });
export async function savePhoto(file: Express.Multer.File | undefined, origin: string) {
  if (!file) return undefined;
  const jpg = file.mimetype === 'image/jpeg' && file.buffer.subarray(0, 3).toString('hex') === 'ffd8ff';
  const png =
    file.mimetype === 'image/png' && file.buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
  if (!jpg && !png) throw new BadRequestException('Image JPG ou PNG requise.');
  const dir = 'uploads/fighters';
  const path = dir + '/' + randomUUID() + (jpg ? '.jpg' : '.png');
  await mkdir(dir, { recursive: true });
  await writeFile(path, file.buffer, { flag: 'wx' });
  return buildFileUrl('/' + path, origin);
}
