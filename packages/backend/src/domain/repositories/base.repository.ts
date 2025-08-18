export interface BaseRepository<T, CreateDto = Partial<T>, UpdateDto = Partial<T>> {
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  create(entity: CreateDto): Promise<T>;
  update(id: string, entity: UpdateDto): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}