export type IWhereCondition = Record<string, any>;
export type IWhereClause = IWhereCondition | IWhereCondition[];

export function mergeWhereConditions(
  where: IWhereClause | undefined,
  extra: IWhereCondition,
): IWhereClause {
  if (where === undefined || where === null) {
    return extra;
  }

  const conditions = Array.isArray(where) ? where : [where];

  if (conditions.length === 0) {
    return extra;
  }

  if (conditions.length === 1) {
    return {
      ...conditions[0],
      ...extra,
    };
  }

  return conditions.map((condition) => ({
    ...condition,
    ...extra,
  }));
}
