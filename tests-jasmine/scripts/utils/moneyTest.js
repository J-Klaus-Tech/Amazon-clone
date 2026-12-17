/*testing with jasmine*/
import { formatCurrency } from "../../../scripts/utils/money.js";

describe('TEST SUITE: Format currency', () => {
  /*test 1*/
    it('converts cents into dollars', () => {
      expect(formatCurrency(2095)).toEqual('20.95');
    });

  /*test2*/
  //using same name as before
  it('works with 0', () => {
    expect(formatCurrency(0)).toEqual('0.00'); 
  });
  /*test3*/
  //using same name as before
  it('rounds up to the nearest cents', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
  /*test4*/
  //using same name as before
  it('rounds down to the nearest cents', () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });

});