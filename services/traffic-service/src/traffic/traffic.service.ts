import { Injectable, NotFoundException } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrafficZoneInput } from './dto/create-traffic-zone.input';
import { UpdateTrafficLevelInput } from './dto/update-traffic-level.input';

@Injectable()
export class TrafficService {
  constructor(private prisma: PrismaService) {}

  async createTrafficZone(input: CreateTrafficZoneInput) {
    return this.prisma.trafficZone.create({ data: input });
  }

  async findAll() {
    return this.prisma.trafficZone.findMany();
  }

  async findById(id: string) {
    const zone = await this.prisma.trafficZone.findUnique({ where: { id } });
    if (!zone) throw new NotFoundException(`Traffic zone ${id} not found`);
    return zone;
  }

  async updateTrafficLevel(input: UpdateTrafficLevelInput) {
    const zone = await this.prisma.trafficZone.findUnique({ where: { id: input.zoneId } });
    if (!zone) throw new NotFoundException(`Traffic zone ${input.zoneId} not found`);
    return this.prisma.trafficZone.update({
      where: { id: input.zoneId },
      data: { density: input.density, level: input.level },
    });
  }

  @Cron('0 */5 * * * *')
  async analyzeTraffic() {
    console.log('Analyzing traffic patterns...');
  }
}
