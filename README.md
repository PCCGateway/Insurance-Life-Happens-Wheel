# Insurance: Life Happens Wheel

A GitHub Pages spinning-wheel / random-event generator for insurance and financial-literacy lessons.

## What it does
Each spin randomly assigns:
1. a real-world insurance event; and
2. one of three coverage states:
   - insured,
   - underinsured,
   - uninsured.

Students see:
- total modeled event cost,
- their modeled personal cost,
- the outcome of their assigned insurance status,
- a side-by-side comparison of all three outcomes,
- and, for selected unpaid-debt scenarios, a classroom wage-garnishment consequence.

## Scenarios included
- apartment fire / negligent candle
- sudden water damage
- guest injury / renters liability
- apartment burglary
- dog-bite liability
- emergency surgery
- broken leg
- ambulance + ER
- at-fault auto crash
- vehicle theft / no comprehensive or gap issue
- 3-month disability
- 6-month disability

## Underinsurance
The activity models underinsurance in several ways:
- personal-property limits too low,
- liability limits too low,
- high health-plan cost sharing,
- insurance exclusions/sublimits,
- auto limits too low,
- no gap coverage,
- disability benefit percentage too low.

## Wage garnishment disclaimer
The simulation does NOT claim that unpaid bills automatically result in garnishment.

For scenarios where garnishment is shown, the classroom narrative assumes:
1. the student does not pay the debt,
2. collection attempts occur,
3. the creditor sues,
4. the creditor obtains a judgment,
5. a court allows garnishment,
6. the classroom model then uses 10% of take-home pay.

Actual law varies by state and debt type. Federal law also limits garnishment for many ordinary debts. The 10% figure is an instructional assumption, not a legal rule.

## GitHub Pages setup
Upload:
- index.html
- style.css
- script.js

Then enable GitHub Pages:
Settings → Pages → Deploy from a branch → main → /root.

## Suggested use
Have each student enter their monthly take-home income from the paycheck module before spinning. That allows the classroom garnishment scenario to calculate 10% of their own simulated monthly take-home income.

Students can spin once for an assigned event, or multiple times for repeated practice.
