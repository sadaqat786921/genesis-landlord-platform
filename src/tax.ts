/* Overseas landlords' tax (HMRC's Non-Resident Landlord scheme) as the landlord sees it.
   Margaret lives in Lagos, Nigeria, so LSP keeps back tax from her rent and from the lease rent it pays her,
   and pays it to HMRC. She gets a yearly tax certificate from LSP by 5 July. No HMRC approval to be paid in full. */
export const MY_TAX = {
  status: 'Tax kept back' as 'UK resident' | 'Tax kept back' | 'HMRC approved',
  country: 'Nigeria (Lagos)', from: '1 Apr 2026', rate: 20, lspHmrcRef: 'NA/LSP/004417',
  letter: { at: '1 Apr 2026', name: 'Overseas tax: how LSP handles your rent (letter from LSP)' },
  certificate: { due: '5 Jul 2027', year: '2026–27' },
};
const r2 = (n: number) => Math.round(n * 100) / 100;
const START = new Date(2026, 3, 1).getTime();
/** Tax kept back from one month's statement: the accountant's figure, here 20% of the rent after LSP's fee, VAT and repairs. */
export function statementTax(monthStart: number, afterCosts: number) {
  if (MY_TAX.status !== 'Tax kept back' || monthStart < START) return 0;
  return r2(Math.max(0, afterCosts) * MY_TAX.rate / 100);
}
/** Tax LSP keeps back from the lease rent it pays you. */
export const leaseTax = (amount: number) => MY_TAX.status === 'Tax kept back' ? r2(amount * MY_TAX.rate / 100) : 0;
