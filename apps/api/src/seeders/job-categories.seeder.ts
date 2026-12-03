import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { jobCategoriesSeed, jobCategoryRoot } from './data/job-categories.data';
import { RefParamRepository } from '@softsurgery/nsa-reference-types/repositories/ref-param.repository';
import { RefTypeRepository } from '@softsurgery/nsa-reference-types/repositories/ref-type.repository';
import { getRandomHexColor } from '@softsurgery/nsa-reference-types/utils/colors';

@Injectable()
export class JobCategoriesSeedCommand {
  constructor(
    private readonly refTypeRepository: RefTypeRepository,
    private readonly refParamRepository: RefParamRepository,
  ) {}

  @Command({
    command: 'seed:job-categories',
    describe: 'seed system job categories',
  })
  async seed() {
    const start = new Date();
    console.log('🚀 Starting seeding of job categories...');
    //=============================================================================================
    let jobCategoryRefType = await this.refTypeRepository.findOne({
      where: { label: jobCategoryRoot.label },
    });
    if (!jobCategoryRefType) {
      jobCategoryRefType = await this.refTypeRepository.findOne({
        where: { id: jobCategoryRoot.id },
      });
    }
    if (!jobCategoryRefType) {
      jobCategoryRefType = await this.refTypeRepository.save({
        id: jobCategoryRoot.id,
        label: jobCategoryRoot.label,
        description: jobCategoryRoot.description,
        extras: {
          color: getRandomHexColor(),
          translations: jobCategoryRoot.translations,
        },
      });
    } else {
      const extras: Record<string, unknown> = {};
      Object.assign(extras, jobCategoryRefType.extras);
      if (jobCategoryRoot.translations) {
        extras.translations = jobCategoryRoot.translations;
      }
      if (!extras.color) {
        extras.color = getRandomHexColor();
      }
      jobCategoryRefType.extras = extras;
      if (jobCategoryRoot.description) {
        jobCategoryRefType.description = jobCategoryRoot.description;
      }
      jobCategoryRefType =
        await this.refTypeRepository.save(jobCategoryRefType);
    }

    await Promise.all(
      jobCategoriesSeed.map(async (jobCategory) => {
        const existingParam = await this.refParamRepository.findOne({
          where: {
            label: jobCategory.label,
            refType: { id: jobCategoryRefType.id },
          },
        });
        const description = `This is a ${jobCategory.label} ref param`;
        if (!existingParam) {
          await this.refParamRepository.save({
            label: jobCategory.label,
            description,
            refType: jobCategoryRefType,
            extras: {
              color: getRandomHexColor(),
              translations: jobCategory.translations,
            },
          });
          return;
        }
        const extras: Record<string, unknown> = {};
        Object.assign(extras, existingParam.extras);
        if (jobCategory.translations) {
          extras.translations = jobCategory.translations;
        }
        if (!extras.color) {
          extras.color = getRandomHexColor();
        }
        existingParam.extras = extras;
        existingParam.description = description;
        existingParam.refType = jobCategoryRefType;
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
