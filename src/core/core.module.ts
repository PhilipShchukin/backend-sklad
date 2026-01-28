import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AndroidModule } from './modules/android/android.module';
import { AuthModule } from './modules/auth/auth.module';
import { DataModule } from './modules/data/data.module';
import { DeviceSyncModule } from './modules/device-sync/device-sync.module';
import { NomenkulatureAgentModule } from './modules/nomenkulature-agent/nomenkulature-agent.module';
import { PackagingModule } from './modules/packaging/packaging.module';
import { ShipmentModule } from './modules/shipment/shipment.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    PackagingModule,
    ShipmentModule,
    AuthModule,
    DataModule,
    AndroidModule,
    DeviceSyncModule,
    NomenkulatureAgentModule,
  ],
})
export class CoreModule {}
