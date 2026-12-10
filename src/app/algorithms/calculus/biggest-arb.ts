import { ArbGroup } from '../../models';

/**
 * Selects the arb bet with the biggest potential
 * from given arbs array
 * @param arbs
 */
export function biggestArb(arbGroups: ArbGroup[]) {
  return arbGroups.reduce((prev, current) =>
    arbPotential(prev) > arbPotential(current) ? prev : current,
  );
}

/**
 * Arb margin (%) of the group. Profits are expressed in each bookie's
 * own currency, so summing them would mix units; the margin does not.
 */
function arbPotential(arbGroup: ArbGroup) {
  // prettier-ignore
  return 100 - arbGroup.reduce((prev, curr) => prev + (100 / curr.bet.odds), 0);
}
