import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { jobTagRoot, jobTagsSeed } from './data/job-tags.data';
import { RefParamRepository } from '@softsurgery/nsa-reference-types/repositories/ref-param.repository';
import { RefTypeRepository } from '@softsurgery/nsa-reference-types/repositories/ref-type.repository';
import { getRandomHexColor } from '@softsurgery/nsa-reference-types/utils/colors';

@Injectable()
export class JobTagsSeedCommand {
  constructor(
    private readonly refTypeRepository: RefTypeRepository,
    private readonly refParamRepository: RefParamRepository,
  ) {}

  @Command({
    command: 'seed:job-tags',
    describe: 'seed system job tags',
  })
  async seed() {
    const start = new Date();
    console.log('🚀 Starting seeding of job tags...');
    //=============================================================================================
    let jobTagsRefType = await this.refTypeRepository.findOne({
      where: { label: jobTagRoot.label },
    });
    if (!jobTagsRefType) {
      jobTagsRefType = await this.refTypeRepository.findOne({
        where: { id: jobTagRoot.id },
      });
    }
    if (!jobTagsRefType) {
      jobTagsRefType = await this.refTypeRepository.save({
        id: jobTagRoot.id,
        label: jobTagRoot.label,
        description: jobTagRoot.description,
        extras: {
          color: getRandomHexColor(),
          translations: jobTagRoot.translations,
        },
      });
    } else {
      const extras: Record<string, unknown> = {};
      Object.assign(extras, jobTagsRefType.extras);
      if (jobTagRoot.translations) {
        extras.translations = jobTagRoot.translations;
      }
      if (!extras.color) {
        extras.color = getRandomHexColor();
      }
      jobTagsRefType.extras = extras;
      if (jobTagRoot.description) {
        jobTagsRefType.description = jobTagRoot.description;
      }
      jobTagsRefType = await this.refTypeRepository.save(jobTagsRefType);
    }

    await Promise.all(
      jobTagsSeed.map(async (jobTag) => {
        const existingParam = await this.refParamRepository.findOne({
          where: {
            label: jobTag.label,
            refType: { id: jobTagsRefType.id },
          },
        });
        const description = `This is a ${jobTag.label} ref param`;
        if (!existingParam) {
          await this.refParamRepository.save({
            label: jobTag.label,
            description,
            refType: jobTagsRefType,
            extras: {
              color: getRandomHexColor(),
              translations: jobTag.translations,
            },
          });
          return;
        }
        const extras: Record<string, unknown> = {};
        Object.assign(extras, existingParam.extras);
        if (jobTag.translations) {
          extras.translations = jobTag.translations;
        }
        if (!extras.color) {
          extras.color = getRandomHexColor();
        }
        existingParam.extras = extras;
        existingParam.description = description;
        existingParam.refType = jobTagsRefType;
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
