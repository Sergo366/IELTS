import { Controller, Get, Inject, Module, Param } from '@nestjs/common';
import { SpeakingService } from './speaking.service';

@Controller('speaking')
class SpeakingController {
  constructor(@Inject(SpeakingService) private readonly speaking: SpeakingService) {}

  @Get()
  catalog() {
    return this.speaking.catalog;
  }

  @Get(':kind/:group/:slug')
  material(@Param('kind') kind: string, @Param('group') group: string, @Param('slug') slug: string) {
    return this.speaking.material(kind, group, slug);
  }
}

@Module({ controllers: [SpeakingController], providers: [SpeakingService] })
export class AppModule {}
