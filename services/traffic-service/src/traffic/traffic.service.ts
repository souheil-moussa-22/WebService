import { Injectable, NotFoundException } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrafficZoneInput } from './dto/create-traffic-zone.input';
import { UpdateTrafficLevelInput } from './dto/update-traffic-level.input';

@Injectable()
export class TrafficService {
  constructor(private prisma: PrismaService) {}

  private getLevel(density: number): 'HIGH' | 'MEDIUM' | 'LOW' {
    if (density > 0.7) return 'HIGH';
    if (density > 0.4) return 'MEDIUM';
    return 'LOW';
  }

  async createTrafficZone(input: CreateTrafficZoneInput) {
    const density = input.density ?? 0;
    const level = this.getLevel(density);
    return this.prisma.trafficZone.create({ data: { ...input, density, level } });
  }

  async findAll() {
    return this.prisma.trafficZone.findMany({ orderBy: { updatedAt: 'desc' } });
  }

  async findById(id: string) {
    const zone = await this.prisma.trafficZone.findUnique({ where: { id } });
    if (!zone) throw new NotFoundException(`Traffic zone ${id} not found`);
    return zone;
  }

  async updateTrafficLevel(input: UpdateTrafficLevelInput) {
    const zone = await this.prisma.trafficZone.findUnique({ where: { id: input.zoneId } });
    if (!zone) throw new NotFoundException(`Traffic zone ${input.zoneId} not found`);
    const level = this.getLevel(input.density);
    return this.prisma.trafficZone.update({
      where: { id: input.zoneId },
      data: { density: input.density, level },
    });
  }

  async getCongestedZones() {
    return this.prisma.trafficZone.findMany({
      where: { level: { in: ['HIGH', 'MEDIUM'] } },
      orderBy: { density: 'desc' },
    });
  }

  async getAnalytics() {
    const zones = await this.prisma.trafficZone.findMany();
    const total = zones.length;
    const highCount = zones.filter(z => z.level === 'HIGH').length;
    const mediumCount = zones.filter(z => z.level === 'MEDIUM').length;
    const lowCount = zones.filter(z => z.level === 'LOW').length;
    const avgDensity = total > 0 ? zones.reduce((acc, z) => acc + z.density, 0) / total : 0;
    return { total, highCount, mediumCount, lowCount, avgDensity };
  }

  @Cron('0 */1 * * * *')
  async simulateDensityUpdates() {
    const zones = await this.prisma.trafficZone.findMany();
    for (const zone of zones) {
      const delta = (Math.random() - 0.5) * 0.1;
      const newDensity = Math.max(0, Math.min(1, zone.density + delta));
      const level = this.getLevel(newDensity);
      await this.prisma.trafficZone.update({ where: { id: zone.id }, data: { density: newDensity, level } });
    }
  }
}
