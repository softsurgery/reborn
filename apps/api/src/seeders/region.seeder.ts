import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { regionRoot, tunisianGovernoratesSeed } from './data/region.data';
import { RefTypeRepository } from '@softsurgery/nsa-reference-types/repositories/ref-type.repository';
import { RefParamRepository } from '@softsurgery/nsa-reference-types/repositories/ref-param.repository';
import { getRandomHexColor } from '@softsurgery/nsa-reference-types/utils/colors';

@Injectable()
export class RegionsSeedCommand {
  constructor(
    private readonly refTypeRepository: RefTypeRepository,
    private readonly refParamRepository: RefParamRepository,
  ) {}

  @Command({
    command: 'seed:regions',
    describe: 'seed system regions',
  })
  async seed() {
    const start = new Date();
    console.log('🚀 Starting seeding of regions...');
    //=============================================================================================
    let regionRefType = await this.refTypeRepository.findOne({
      where: { label: regionRoot.label },
    });
    if (!regionRefType) {
      regionRefType = await this.refTypeRepository.findOne({
        where: { id: regionRoot.id },
      });
    }
    if (!regionRefType) {
      regionRefType = await this.refTypeRepository.save({
        id: regionRoot.id,
        label: regionRoot.label,
        description: regionRoot.description,
        extras: {
          color: getRandomHexColor(),
          translations: regionRoot.translations,
        },
      });
    } else {
      const extras: Record<string, unknown> = {};
      Object.assign(extras, regionRefType.extras);
      if (regionRoot.translations) {
        extras.translations = regionRoot.translations;
      }
      if (!extras.color) {
        extras.color = getRandomHexColor();
      }
      regionRefType.extras = extras;
      if (regionRoot.description) {
        regionRefType.description = regionRoot.description;
      }
      regionRefType = await this.refTypeRepository.save(regionRefType);
    }

    await Promise.all(
      tunisianGovernoratesSeed.map(async (region) => {
        const existingParam = await this.refParamRepository.findOne({
          where: {
            label: region.label,
            refType: { id: regionRefType.id },
          },
        });
        const description = `This is a ${region.label} reference param`;
        if (!existingParam) {
          await this.refParamRepository.save({
            label: region.label,
            description,
            refType: regionRefType,
            extras: {
              color: getRandomHexColor(),
              translations: region.translations,
            },
          });
          return;
        }
        const extras: Record<string, unknown> = {};
        Object.assign(extras, existingParam.extras);
        if (region.translations) {
          extras.translations = region.translations;
        }
        if (!extras.color) {
          extras.color = getRandomHexColor();
        }
        existingParam.extras = extras;
        existingParam.description = description;
        existingParam.refType = regionRefType;
        await this.refParamRepository.save(existingParam);
      }),
    );
    //=============================================================================================
    const end = new Date();
    console.log(
      `✅ Seeding completed in ${end.getTime() - start.getTime()}ms ⏱️`,
    );
  }
}
