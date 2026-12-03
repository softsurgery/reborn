import { Command } from 'nestjs-command';
import { Injectable } from '@nestjs/common';
import { currenciesSeed, currencyRoot } from './data/currencies.data';
import { RefTypeRepository } from '@softsurgery/nsa-reference-types/repositories/ref-type.repository';
import { RefParamRepository } from '@softsurgery/nsa-reference-types/repositories/ref-param.repository';
import { getRandomHexColor } from '@softsurgery/nsa-reference-types/utils/colors';

@Injectable()
export class CurrenciesSeedCommand {
  constructor(
    private readonly refTypeRepository: RefTypeRepository,
    private readonly refParamRepository: RefParamRepository,
  ) {}

  @Command({
    command: 'seed:currencies',
    describe: 'Seed system currencies',
  })
  async seed() {
    const start = new Date();
    console.log('🚀 Starting seeding of currencies...');
    //=============================================================================================
    let currencyRefType = await this.refTypeRepository.findOne({
      where: { label: currencyRoot.label },
    });
    if (!currencyRefType) {
      currencyRefType = await this.refTypeRepository.findOne({
        where: { id: currencyRoot.id },
      });
    }
    if (!currencyRefType) {
      currencyRefType = await this.refTypeRepository.save({
        id: currencyRoot.id,
        label: currencyRoot.label,
        description: currencyRoot.description,
        extras: {
          color: getRandomHexColor(),
          translations: currencyRoot.translations,
        },
      });
    } else {
      const extras: Record<string, unknown> = {};
      Object.assign(extras, currencyRefType.extras);
      if (currencyRoot.translations) {
        extras.translations = currencyRoot.translations;
      }
      if (!extras.color) {
        extras.color = getRandomHexColor();
      }
      currencyRefType.extras = extras;
      if (currencyRoot.description) {
        currencyRefType.description = currencyRoot.description;
      }
      currencyRefType = await this.refTypeRepository.save(currencyRefType);
    }

    await Promise.all(
      currenciesSeed.map(async (currency) => {
        const existingParam = await this.refParamRepository.findOne({
          where: {
            label: currency.label,
            refType: { id: currencyRefType.id },
          },
        });
        if (!existingParam) {
          await this.refParamRepository.save({
            label: currency.label,
            description: currency.label,
            refType: currencyRefType,
            extras: {
              color: getRandomHexColor(),
              translations: currency.translations,
              code: currency.code,
              digitsAfterComma: currency.digitsAfterComma,
              symbol: currency.symbol,
            },
          });
          return;
        }
        const extras: Record<string, unknown> = {};
        Object.assign(extras, existingParam.extras);
        extras.code = currency.code;
        extras.digitsAfterComma = currency.digitsAfterComma;
        extras.symbol = currency.symbol;
        if (currency.translations) {
          extras.translations = currency.translations;
        }
        if (!extras.color) {
          extras.color = getRandomHexColor();
        }
        existingParam.extras = extras;
        existingParam.description = currency.label;
        existingParam.refType = currencyRefType;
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
