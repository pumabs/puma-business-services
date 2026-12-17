// Central calculator inputs. Percentages are integer basis points (100 = 1%).
// Keep historical periods intact. Add a new period for a new tax year.
// Before changing rates, recheck the linked sources, narrative, charts and examples.
export const rates = {
  vatRegistration2026: 90000,
  payroll2026:{threshold:417,ni:15,lower:520,upper:4189,pension:3},
  corporation2026:{lower:50000,upper:250000,small:19,main:25,fraction:3},
  home2026: [[101,26],[51,18],[25,10],[0,0]],
  mtdApril2027: 30000,
  smallLoans2026: 10000,
  "2027/28": {
    car:{ electric:500, petrol130:3200, class1A:1500, income:[2000,4000,4500] },
    dividends:{ allowanceGBP:500, bands:[1075,3575,3935] }
  },
  // The first expense option means no immediate relief. It is not a statutory rate.
  december2026: { cis:[0,2000,3000], expense:[0,1900,2500] }
};
