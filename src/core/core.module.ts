import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

// import { AndroidModule } from './modules/android/android.module';
import { AuthModule } from './modules/auth/auth.module';
import { DataModule } from './modules/data/data.module';
import { PackagingModule } from './modules/packaging/packaging.module';
import { ProductTemplateModule } from './modules/product-template/product-template.module';
import { CoreShipmentModule } from './modules/shipment/core.shipment.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    PackagingModule,
    CoreShipmentModule,
    AuthModule,
    DataModule,
    // AndroidModule,
    ProductTemplateModule,
  ],
})
export class CoreModule {}
