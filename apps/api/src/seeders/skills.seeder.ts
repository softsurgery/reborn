import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { RefTypeRepository } from '@softsurgery/nsa-reference-types/repositories/ref-type.repository';
import { RefParamRepository } from '@softsurgery/nsa-reference-types/repositories/ref-param.repository';
import { skillRoot, skills } from './data/skills.data';
import { getRandomHexColor } from '@softsurgery/nsa-reference-types/utils/colors';

@Injectable()
export class SkillsSeedCommand {
  constructor(
    private readonly refTypeRepository: RefTypeRepository,
    private readonly refParamRepository: RefParamRepository,
  ) {}

  @Command({
    command: 'seed:skills',
    describe: 'seed skills',
  })
  async seed() {
    const start = new Date();
    console.log('🚀 Starting seeding of skills...');
    //=============================================================================================
    let skillRefType = await this.refTypeRepository.findOne({
      where: { label: skillRoot.label },
    });
    if (!skillRefType) {
      skillRefType = await this.refTypeRepository.findOne({
        where: { id: skillRoot.id },
      });
    }
    if (!skillRefType) {
      skillRefType = await this.refTypeRepository.save({
        id: skillRoot.id,
        label: skillRoot.label,
        description: skillRoot.description,
        extras: {
          color: getRandomHexColor(),
          translations: skillRoot.translations,
        },
      });
    } else {
      const extras: Record<string, unknown> = {};
      Object.assign(extras, skillRefType.extras);
      if (skillRoot.translations) {
        extras.translations = skillRoot.translations;
      }
      if (!extras.color) {
        extras.color = getRandomHexColor();
      }
      skillRefType.extras = extras;
      if (skillRoot.description) {
        skillRefType.description = skillRoot.description;
      }
      skillRefType = await this.refTypeRepository.save(skillRefType);
    }

    await Promise.all(
      skills.map(async (skill) => {
        const existingParam = await this.refParamRepository.findOne({
          where: {
            label: skill.label,
            refType: { id: skillRefType.id },
          },
        });
        const description = `This is a ${skill.label} reference param`;
        if (!existingParam) {
          await this.refParamRepository.save({
            label: skill.label,
            description,
            refType: skillRefType,
            extras: {
              color: getRandomHexColor(),
              translations: skill.translations,
            },
          });
          return;
        }
        const extras: Record<string, unknown> = {};
        Object.assign(extras, existingParam.extras);
        if (skill.translations) {
          extras.translations = skill.translations;
        }
        if (!extras.color) {
          extras.color = getRandomHexColor();
        }
        existingParam.extras = extras;
        existingParam.description = description;
        existingParam.refType = skillRefType;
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
