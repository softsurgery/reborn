import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StorageModule } from '@softsurgery/nsa-storage/storage.module';
import { StorageEntity } from '@softsurgery/nsa-storage/entities/storage.entity';
import { StorageRepository } from '@softsurgery/nsa-storage/repositories/storage.repository';
import { StorageFolderEntity } from 'src/modules/storage-folders/entities/storage-folder.entity';
import { StorageFolderRepository } from 'src/modules/storage-folders/repositories/storage-folder.repository';
import { StorageFolderService } from 'src/modules/storage-folders/services/storage-folder.service';
import { StorageFolderCatalogService } from './services/storage-folder-catalog.service';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([StorageFolderEntity, StorageEntity]),
    StorageModule,
  ],
  providers: [
    StorageFolderRepository,
    StorageRepository,
    StorageFolderService,
    StorageFolderCatalogService,
  ],
  exports: [StorageFolderService, StorageFolderCatalogService],
})
export class AppStorageFolderModule {}
