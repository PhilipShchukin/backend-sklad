import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PackagingController } from './packaging.controller';
import { PackagingService } from './packaging.service';

@Module({
  imports: [AuthModule, HttpModule],
  controllers: [PackagingController],
  providers: [PackagingService],
})
export class PackagingModule {}
