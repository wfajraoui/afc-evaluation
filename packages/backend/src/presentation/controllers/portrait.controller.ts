import {
  Controller,
  Get,
  Header,
  Inject,
  NotFoundException,
  Param,
  StreamableFile,
} from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { FIGHTER_REPOSITORY, FighterRepository } from '@/domain/repositories/fighter.repository';

@Controller('fighters')
export class PortraitController {
  constructor(@Inject(FIGHTER_REPOSITORY) private readonly fighters: FighterRepository) {}

  @Get(':id/photo')
  @Header('Cache-Control', 'private, no-store')
  @Header('X-Content-Type-Options', 'nosniff')
  async photo(@Param('id') id: string) {
    if (!/^[a-f\d]{24}$/i.test(id)) throw new NotFoundException();
    const fighter = await this.fighters.findById(id);
    // Older records may contain an absolute URL. Resolve only files from the local volume.
    const filename = fighter?.photoUrl?.match(/\/uploads\/fighters\/([\w-]+\.(?:png|jpe?g))$/i)?.[1];
    if (!filename) throw new NotFoundException();
    try {
      const bytes = await readFile('uploads/fighters/' + filename);
      return new StreamableFile(bytes, { type: /\.png$/i.test(filename) ? 'image/png' : 'image/jpeg' });
    } catch {
      throw new NotFoundException();
    }
  }
}
