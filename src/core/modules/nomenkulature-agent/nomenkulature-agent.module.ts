import { Module } from '@nestjs/common';
import { NomenkulatureAgentService } from './nomenkulature-agent.service';
import { NomenkulatureAgentController } from './nomenkulature-agent.controller';

@Module({
  controllers: [NomenkulatureAgentController],
  providers: [NomenkulatureAgentService],
})
export class NomenkulatureAgentModule {}
