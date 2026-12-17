export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Guide' | 'Market Analysis';
  image?: string;
  author: string;
  timestamp: number;
  content: string;
};

const at = (iso: string) => new Date(`${iso}T09:00:00+05:30`).getTime();

/**
 * Evergreen explainers plus sourced market analysis. Every figure in a Market Analysis entry
 * must come from a named published source (FADA, SIAM, company reports) and be cited in the article.
 */
export const articles: Article[] = [
  {
    slug: 'bajaj-dominar-400-tft-update-launched-price-2-14-lakh-google-maps-usb-c',
    title: 'New Bajaj Dominar 400 Launched at ₹2.14 Lakh: 5-Inch TFT, Google Maps Mirroring and USB-C',
    excerpt: 'Bajaj has updated the Dominar 400 with a TFT console, navigation mirroring and a Type-C port for about ₹3,000 more. What changed, what did not, and rival prices.',
    category: 'Market Analysis',
    image: '/images/bikes/bajaj-dominar-400.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-12-17T20:30:00+05:30').getTime(),
    content: `**Bajaj Auto has updated the Dominar 400 with a 5-inch TFT console, Google Maps mirroring over Bluetooth and a USB Type-C charging port. It costs ₹2.14 lakh ex-showroom Delhi, just under ₹3,000 more than the outgoing bike. The 349 cc engine and the chassis are unchanged.**

## What is new on the Dominar 400

| Item | Before | Now |
| :--- | :--- | :--- |
| Instrument console | Colour LCD | 5-inch TFT |
| Navigation | None on the console | Google Maps mirroring |
| Phone features | Basic | Music control and document storage over Bluetooth |
| Charging port | USB Type-A | USB Type-C |
| Price (ex-showroom Delhi) | About ₹2.14 lakh less ₹3,000 | ₹2.14 lakh |

Bajaj says the rest of the bike is unchanged, so this is a feature update and not a new model.

## Engine and hardware

| Item | Figure |
| :--- | :--- |
| Engine | 349 cc, single-cylinder |
| Power | 40 hp at 9,000 rpm |
| Torque | 33 Nm at 7,500 rpm |
| Front suspension | 43 mm USD fork |
| Rear suspension | Monoshock |
| Brakes | 320 mm front disc, 230 mm rear disc |

## Is the update worth it?

For a bike that is often used on highways, turn-by-turn directions on the console remove the need for a handlebar phone mount, and the Type-C port suits current phones. If you already own a Dominar 400, nothing about the engine or ride changes, so there is no reason to upgrade. If you were about to buy one, the extra ₹3,000 or so is small for the TFT.

## Rivals at a similar price

Bikes in the same ₹2 lakh to ₹2.1 lakh range include the Royal Enfield Meteor 350 (from ₹1.96 lakh), the Honda XR300 Rally (from ₹2.08 lakh), the Jawa 42 Bobber All Stars (₹2.09 lakh), the Triumph Speed T4 (₹2.09 lakh) and the QJ Motor SRC 500 (₹2.10 lakh). They are different kinds of bikes, so compare them by how you ride.

## FAQ

**What is the new Bajaj Dominar 400 price?** ₹2.14 lakh, ex-showroom Delhi.

**Does it have navigation?** Yes. The TFT mirrors Google Maps from your phone over Bluetooth.

**Has the engine changed?** No. It is the same 349 cc motor, with 40 hp and 33 Nm.

**Does it have a USB Type-C port?** Yes, it replaces the Type-A socket.

*Price, features and specifications are from Bajaj Auto's launch announcement of 2 December 2026. Rival prices are current listings and may change.*`,
  },
  {
    slug: 'november-2026-two-wheeler-sales-results-honda-hero-tvs-bajaj-royal-enfield-retail-record',
    title: 'November 2026 Two-Wheeler Sales: Honda Leads, Hero Falls 8%, TVS Within 2,225 Units, Retail Hits a Record 33.85 Lakh',
    excerpt: 'Company-reported November 2026 dispatches for Honda, Hero, TVS, Bajaj and Royal Enfield, how our estimates compared, and why record showroom registrations (up 28%) point to a different December.',
    category: 'Market Analysis',
    image: '/images/bikes/honda-activa-125.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-12-10T13:30:00+05:30').getTime(),
    content: `**Honda Motorcycle & Scooter India was the biggest two-wheeler maker in November 2026, with 5,94,282 units dispatched. Hero MotoCorp fell 8% to 5,57,335, and TVS Motor, at 5,55,110 two-wheelers, finished just 2,225 units behind Hero. Bajaj Auto was flat and Royal Enfield grew 10%. At the showroom it was a different picture: dealers registered a record 33.85 lakh two-wheelers, up 28%.**

![November 2026 two-wheeler dispatches for Honda, Hero, TVS, Bajaj and Royal Enfield compared with November 2025 | BikeChala Analysis](/images/news/november-2026-two-wheeler-dispatches-actual-by-brand.svg)

## November 2026 dispatches by company

| Company | Nov 2026 | Nov 2025 | Change |
| :--- | :--- | :--- | :--- |
| Honda Motorcycle & Scooter India | 5,94,282 | 5,91,154 | +0.5% |
| Hero MotoCorp | 5,57,335 | 6,04,490 | -8% |
| TVS Motor (two-wheelers) | 5,55,110 | 4,97,841 | +12% |
| Bajaj Auto (two-wheelers) | 3,82,099 | 3,79,714 | +1% |
| Royal Enfield | 1,10,769 | 1,00,670 | +10% |

These are dispatches to dealers and exporters, and each figure includes exports. TVS's total of 5,81,063 also counts three-wheelers, so we use its two-wheeler number here. Bajaj's total of 4,54,935 includes commercial vehicles for the same reason.

## What each company reported

- **Honda:** Domestic dispatches slipped 0.6% to 5,30,197, while exports rose 11% to 64,085. The company said it adjusted dispatches after building inventory before the festive season.
- **Hero MotoCorp:** Domestic dispatches fell to 5,29,066 from 5,70,520, and exports to 28,269 from 33,970. Motorcycles fell to 4,88,159 from 5,39,128, but scooters rose to 69,176 from 65,362. VIDA electric dispatches were 24,708.
- **TVS Motor:** Domestic two-wheelers grew 10% to 4,00,526 and exports of two-wheelers grew 17% to 1,54,584. Electric two-wheelers were up 54% at 58,950.
- **Bajaj Auto:** Domestic two-wheelers fell 11% to 1,80,333, held up by exports, which grew 14% to 2,01,766. More than half of its two-wheelers went abroad this month.
- **Royal Enfield:** Domestic sales grew 13% to 1,01,926, while exports fell 14% to 8,843. The Himalayan 750 launched on 27 November, so it had almost no effect on these numbers.

## How our estimates did

Our [1 December preview](/news/november-2026-two-wheeler-sales-preview-hero-tvs-bajaj-royal-enfield-ather-estimates) used pre-release estimates, and several were too high:

| Company | Estimate | Actual |
| :--- | :--- | :--- |
| Hero MotoCorp | +7% | -8% |
| TVS Motor | +19% | +12% |
| Bajaj Auto | +13% | +1% |
| Royal Enfield | +18% | +10% |

Every brand came in below the estimate, and Hero shrank instead of growing.

## Retail was far stronger than dispatches

Dealer registrations tracked by FADA tell a different story from the dispatch numbers:

| Brand | Nov 2026 retail | Change | Share |
| :--- | :--- | :--- | :--- |
| Hero MotoCorp | 11,94,438 | +32.7% | 35.3% |
| Honda | 8,57,634 | +34.1% | 25.3% |
| TVS Motor | 6,19,922 | +34.0% | 18.3% |
| Bajaj Auto | 2,91,951 | +7.8% | 8.6% |
| Royal Enfield | 1,19,304 | -2.9% | 3.5% |
| Suzuki | 1,16,159 | +4.5% | 3.4% |
| Yamaha | 90,459 | +23.4% | 2.7% |
| Ather Energy | 32,818 | +48.0% | 1.0% |

Total retail was 33,85,408 units, up 28% from 26,44,230. Hero, Honda and TVS together took about 79% of the market.

Retail ran well ahead of dispatches. That fits Honda's comment about pre-festive stock: dealers sold units they were already holding after Diwali, so makers had less reason to ship more. It also means showrooms may be thinner going into December than the dispatch numbers suggest. Royal Enfield is the exception, with retail down 2.9% while dispatches rose 10%.

## What it means if you're buying

- **Commuter bikes and scooters:** after a record month, dealers have less old stock to clear, so expect fewer deep discounts on Honda, Hero and TVS models in the next few weeks. Ask for any year-end offer in writing.
- **Electric scooters:** TVS and Ather both grew by about half. Compare running costs with our [best electric scooters](/best/best-electric-scooters) list.
- **Royal Enfield:** weaker retail may give you room to negotiate on accessories. The Himalayan 750 is the new bike to watch from December.

Check what a bike really costs with the [on-road price calculator](/tools/on-road-price-calculator) and [EMI calculator](/tools/emi-calculator). To see how October's retail compared, read our [October retail breakdown](/news/october-2026-two-wheeler-retail-sales-fada-honda-hero-tvs-bajaj).

## FAQ

**Which company sold the most two-wheelers in November 2026?** Honda Motorcycle & Scooter India dispatched the most, at 5,94,282 units. At the showroom, Hero MotoCorp registered the most, at 11,94,438.

**Did Hero MotoCorp sales fall in November 2026?** Dispatches fell 8% to 5,57,335 units. Retail registrations rose about 33%.

**How close are TVS and Hero?** TVS dispatched 5,55,110 two-wheelers against Hero's 5,57,335, a gap of 2,225 units.

**How many two-wheelers were registered in November 2026?** 33,85,408, up 28% from November 2025.

**When will industry-wide dispatch numbers come out?** SIAM usually publishes them in mid-December.

*Dispatch figures are from company sales announcements by Honda Motorcycle & Scooter India, Hero MotoCorp, TVS Motor, Bajaj Auto and Royal Enfield, published on 1 December 2026. Retail figures are FADA registration data. Shares, rankings and the Hero-TVS gap are BikeChala calculations. Company totals include exports.*`,
  },
  {
    slug: 'royal-enfield-himalayan-750-launched-india-price-4-89-lakh-variants-specs-rivals',
    title: 'Royal Enfield Himalayan 750 Launched at ₹4.89 Lakh: Variant-Wise Prices, 55 hp Twin, and How It Undercuts Every 750 Rival',
    excerpt: 'The Himalayan 750 is on sale in India from ₹4,89,490 to ₹6,29,000 ex-showroom, under the BMW F 450 GS and less than half the price of a Transalp. Variant prices, specs, the UK price gap, and who should buy it.',
    category: 'Market Analysis',
    image: '/images/bikes/royal-enfield-himalayan-450.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-12-01T09:00:00+05:30').getTime(),
    content: `**Royal Enfield has launched the Himalayan 750 in India at ₹4,89,490 (ex-showroom). The top Antarctic Silver version costs ₹6,29,000. The bike was launched on 27 November 2026 at Motoverse in Goa. It uses a new 743cc air/oil-cooled parallel-twin making 55 hp, and it is now Royal Enfield's most affordable 750. Bookings are open at dealers across India, and deliveries have started for riders who booked priority slots at Motoverse.**

![Royal Enfield Himalayan 750 India ex-showroom price compared with Himalayan 450, KTM 390 Adventure S, BMW F 450 GS, Honda NX500, Suzuki V-Strom 800 DE and Honda Transalp | BikeChala Analysis](/images/news/royal-enfield-himalayan-750-india-price-vs-rivals.svg)

## Himalayan 750 price list

| Variant (colour) | Ex-showroom price |
| :--- | :--- |
| Aztec Green / Tectonic Black | ₹4,89,490 |
| Viking Bronze / Siberia White | ₹5,14,495 |
| Antarctic Silver | ₹6,29,000 |

The Antarctic Silver is ₹1.40 lakh more than the base bike. In the UK, this version comes with GIVI luggage, so check with your dealer exactly what the Indian version includes before you pay for it.

## The price is the story

Earlier expectations ranged from ₹4 lakh to ₹5.5 lakh, and the base price lands near the middle of that range. Here is what it means against the bikes buyers will compare it with:

- **₹1.81 lakh more than the [Himalayan 450](/bikes/royal-enfield/himalayan-450)**, for a twin-cylinder engine with about 15 hp more power.
- **About ₹5,500 less than the [BMW F 450 GS](/bikes/bmw-motorrad/f-450-gs)**, even though the F 450 GS has a smaller engine.
- **₹2.55 lakh less than the [Honda NX500](/bikes/honda/nx500)**.
- **Less than half the price of the [Honda XL750 Transalp](/bikes/honda/xl750-transalp)** (₹13.20 lakh) and the [Suzuki V-Strom 800 DE](/bikes/suzuki/v-strom-800-de) (₹11.01 lakh).

In the UK the Himalayan 750 starts at £6,999, about ₹8.92 lakh. The Indian price is roughly ₹4 lakh lower, because the bike is built here and avoids import costs.

## Himalayan 750 specs

| Spec | Himalayan 750 |
| :--- | :--- |
| Engine | 743cc air/oil-cooled parallel-twin |
| Power and torque | 55 hp at 7,000 rpm, 63 Nm at 5,000 rpm |
| Gearbox | 6-speed, slip-and-assist clutch |
| Suspension | Showa USD fork, Showa monoshock, preload-adjustable |
| Wheels and tyres | 19-inch front (110/80), 17-inch rear (150/70), tubeless |
| Brakes | 280 mm front, 255 mm rear, dual-channel ABS |
| Seat height | 815 mm |
| Ground clearance | 205 mm |
| Kerb weight | 224 kg |
| Fuel tank | 17.8 litres |
| Electronics | Road, Sport, Rain and Custom modes, switchable traction control, cruise control, 4-inch colour TFT with navigation |

## Who should buy it

- **Himalayan 450 owners who want to upgrade:** this is the obvious next step. You get twin-cylinder smoothness for highway touring and cruise control, and the riding position will feel familiar.
- **Buyers deciding between it and the F 450 GS:** the Himalayan has more power and costs a little less, but the BMW weighs much less. If you ride a lot off-road, test-ride both.
- **Riders who can't stretch to a Transalp or V-Strom:** the Himalayan 750 gives you most of the touring ability for less than half the money. The trade-off is around 35 hp less power and less sophisticated suspension.

At 224 kg it's no lightweight, so if you're new to big bikes, practise slow-speed handling first. For the full upgrade picture, read our earlier [Himalayan 750 specs and UK price story](/news/royal-enfield-himalayan-750-specs-uk-price-india-launch-motoverse). Then use the [on-road price calculator](/tools/on-road-price-calculator) and [EMI calculator](/tools/emi-calculator) to see your real cost. You can also browse [all Royal Enfield bikes](/bikes/royal-enfield) or our [best adventure bikes](/best/best-cruiser-and-adventure-bikes).

## FAQ

**What is the Himalayan 750 price in India?** ₹4,89,490 to ₹6,29,000 ex-showroom.

**How powerful is the Himalayan 750?** 55 hp at 7,000 rpm and 63 Nm at 5,000 rpm, from a 743cc parallel-twin.

**Does it get cruise control?** Yes. It also gets switchable traction control and four riding modes.

**What is the seat height?** 815 mm.

**When do deliveries start?** Deliveries have begun for Motoverse priority bookings, and bookings are open at dealers.

*Prices and specifications are as announced at launch. Rival prices are ex-showroom figures listed on BikeChala. Price differences and the INR conversion of the UK price are BikeChala calculations.*`,
  },
  {
    slug: 'bmw-m-1000-rr-launched-india-price-59-90-lakh-218-hp-winglets-specs',
    title: 'BMW M 1000 RR Launched in India at ₹59.90 Lakh: 218 hp, Carbon Winglets 3.0, M Competition Package Standard',
    excerpt: 'The updated BMW M 1000 RR costs ₹59.90 lakh ex-showroom, making it BMW Motorrad\'s most expensive bike in India. It has 218 hp, 194 kg, new carbon winglets and a standard M Competition Package. Specs, what\'s new, and how it compares with the S 1000 RR.',
    category: 'Market Analysis',
    image: '/images/bikes/bmw-motorrad-s-1000-rr.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-12-01T08:50:00+05:30').getTime(),
    content: `**BMW Motorrad has launched the updated M 1000 RR in India at ₹59.90 lakh (ex-showroom). It arrives as a fully imported (CBU) bike and is now BMW's most expensive motorcycle on sale in India. Power rises by 6 hp to 218 hp, and the M Competition Package, previously an extra-cost version, is now standard. The bike was launched on 28 November 2026, and bookings are open at BMW Motorrad dealers.**

![BMW M 1000 RR 2026 India launch: price, engine, chassis and aero highlights, plus price compared with the BMW S 1000 RR and Honda CBR1000RR-R SP | BikeChala Analysis](/images/news/bmw-m-1000-rr-2026-india-launch-specs.svg)

## BMW M 1000 RR specs

| Spec | M 1000 RR (2026) |
| :--- | :--- |
| Engine | 999cc inline-four |
| Power | 218 hp at 14,500 rpm |
| Torque | 113 Nm at 11,100 rpm |
| Top speed | over 300 km/h (claimed) |
| Unladen weight | 194 kg |
| Fuel tank | 16.5 litres |
| Seat height | 865 mm |
| Front suspension | 45 mm fully adjustable USD fork, 120 mm travel |
| Rear suspension | Fully adjustable monoshock, 118 mm travel |
| Brakes | Twin 320 mm front discs, 220 mm rear disc |

## What's new

- **More power:** a revised cylinder head, titanium valves, a titanium exhaust and a shorter-throw M throttle (58-degree rotation) add 6 hp.
- **M Winglets 3.0:** a redesigned front fairing with carbon-fibre winglets that BMW says add downforce.
- **Chassis changes:** a new left-side engine mount and revised flex at the steering head.
- **Electronics:** Dynamic Traction Control with Slide Control (which uses a steering-angle sensor), Brake Slide Assist in Race ABS Pro, and a new Slick ABS mode for track tyres. You also get Riding Modes Pro, engine-brake control, Hill Start Control Pro and cruise control.

## M Competition Package, now standard

It includes M carbon wheels and extra carbon parts, lighter M footrests, an M Endurance chain with DLC coating, a milled swingarm pivot and an activation code for the M GPS Laptrigger lap timer. When the M 1000 RR first launched in India in 2023 it started at ₹49 lakh, with the Competition version costing more. Bundling the package explains part of the jump to ₹59.90 lakh.

## Is it worth ₹36 lakh more than an S 1000 RR?

The [BMW S 1000 RR](/bikes/bmw-motorrad/s-1000-rr) costs ₹23.75 lakh, so the M 1000 RR is about ₹36 lakh more. That buys carbon wheels and bodywork, winglets, homologation-grade engine parts and track electronics. On the road, very few riders will be able to use the difference. The M 1000 RR is built for track days and for collectors. The [Honda CBR1000RR-R SP](/bikes/honda/cbr1000rr-r-sp) at ₹23.72 lakh is the other obvious alternative.

**Ownership:** BMW gives a 3-year, unlimited-kilometre warranty, extendable to five years, plus 24x7 roadside assistance. Insurance on a ₹60 lakh bike will be a big yearly cost, so get a quote before you book. Use the [on-road price calculator](/tools/on-road-price-calculator) to see the full cost.

## FAQ

**What is the BMW M 1000 RR price in India?** ₹59.90 lakh ex-showroom.

**How much power does it make?** 218 hp at 14,500 rpm and 113 Nm at 11,100 rpm.

**Is the M Competition Package included?** Yes, it is now standard.

**Is it locally assembled?** No. It is a fully imported (CBU) motorcycle.

*Price and specifications are as announced at launch. Rival prices are ex-showroom figures listed on BikeChala. Price differences are BikeChala calculations.*`,
  },
  {
    slug: 'november-2026-two-wheeler-sales-preview-hero-tvs-bajaj-royal-enfield-ather-estimates',
    title: 'November 2026 Two-Wheeler Sales Preview: Market Seen Up 12–15% — TVS Closes In on Hero, Ather Up ~39%',
    excerpt: 'Two-wheeler makers report November 2026 sales today. Estimates put TVS at about 6.15 lakh (+19%), within 34,000 units of Hero (~6.49 lakh), with Royal Enfield up about 18% and Ather up about 39%. Brand-wise estimates and what to watch.',
    category: 'Market Analysis',
    image: '/images/bikes/hero-splendor-plus.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-12-01T08:40:00+05:30').getTime(),
    content: `**Two-wheeler makers release their November 2026 sales today, 1 December. Estimates compiled ahead of the release point to two-wheeler dispatches growing 12–15% year-on-year, faster than passenger cars. The standout is TVS Motor. At an estimated 6.15 lakh units (+19%), it would finish within about 34,000 units of market leader Hero MotoCorp.**

![Estimated November 2026 two-wheeler dispatches for Hero MotoCorp, TVS Motor, Bajaj Auto, Royal Enfield and Ather Energy compared with November 2025 | BikeChala Analysis](/images/news/november-2026-two-wheeler-sales-estimates-preview.svg)

## Brand-wise November 2026 estimates

| Company | Nov 2025 | Nov 2026 estimate | Expected growth |
| :--- | :--- | :--- | :--- |
| Hero MotoCorp | 6.04 lakh | ~6.49 lakh | +7% |
| TVS Motor | 5.20 lakh | ~6.15 lakh | +19% |
| Bajaj Auto | 4.53 lakh | ~5.10 lakh | +13% |
| Royal Enfield | ~1.00 lakh | ~1.19 lakh | +18% |
| Ather Energy | 23,700 | ~33,000 | +39% |

These were estimates, not company figures. The actual numbers are in our [November 2026 sales results](/news/november-2026-two-wheeler-sales-results-honda-hero-tvs-bajaj-royal-enfield-retail-record). Company totals can include exports, so read each release carefully before comparing brands.

## What to watch

**1. TVS vs Hero.** Hero is expected to grow only 7%, while TVS is expected to grow 19%. If the estimates hold, the gap between them narrows to about 34,000 units. Scooters are the main reason: in October, scooter dispatches grew about 31%. See our [SIAM October analysis](/news/siam-october-2026-two-wheeler-dispatches-25-78-lakh-scooters-surge-31-percent).

**2. Royal Enfield's momentum.** About 1.19 lakh units would be one of its strongest Novembers. The Himalayan 750 launched on 27 November, too late to affect November's numbers.

**3. Electric share.** Electric two-wheelers are expected to take about 6–7% of the market. Ather, at about 33,000 units (+39%), is growing fastest of the companies covered. Compare models in our [best electric scooters](/best/best-electric-scooters) list.

**4. Dispatches are not retail.** These numbers are shipments to dealers. In October, Diwali fell late, so retail registrations lagged behind dispatches. November retail data, due later in the month, will show whether customer demand caught up. Read the [October retail breakdown](/news/october-2026-two-wheeler-retail-sales-fada-honda-hero-tvs-bajaj).

## What it means if you're buying

Dealers going into December with full stock usually means year-end offers, especially on commuter bikes and scooters before the model year changes. Before you negotiate, check the real cost with the [on-road price calculator](/tools/on-road-price-calculator) and [EMI calculator](/tools/emi-calculator).

## FAQ

**When are November 2026 two-wheeler sales released?** Companies report on 1 December. Industry-wide dispatch data follows in mid-December, and retail data later in the month.

**Which company is expected to sell the most two-wheelers?** Hero MotoCorp, with about 6.49 lakh units.

**Which company is expected to grow fastest?** Ather Energy, at about 39%. Among the big four, TVS Motor leads at about 19%.

*November 2026 figures are brokerage estimates compiled before the official release. November 2025 figures are company-reported. This article will be updated with official numbers.*`,
  },
  {
    slug: 'hero-splendor-plus-price-hike-november-2026-variant-wise-new-prices',
    title: 'Hero Splendor+ Price Hike (Nov 2026): Drum Now ₹78,912, i3S ₹80,045, XTEC from ₹82,418 — Variant-Wise Old vs New Prices',
    excerpt: 'Hero has raised Splendor+ prices by up to ₹3,086. Variant-wise old and new ex-showroom prices, the Flex E85 version at ₹84,042 and what the hike means for commuter buyers.',
    category: 'Market Analysis',
    image: '/images/bikes/hero-splendor-plus.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-21T08:10:00+05:30').getTime(),
    content: `**Hero MotoCorp has raised the price of the Splendor+ by up to ₹3,086 across variants. The entry Drum variant now costs ₹78,912 (ex-showroom, Delhi), up ₹1,135, while the Special Editions saw the largest rise of ₹3,086. The changes were reported on 20 November 2026.**

## Hero Splendor+ new prices, variant-wise

| Variant | Old price | New price | Increase |
|---|---|---|---|
| Splendor+ Drum | ₹77,777 | ₹78,912 | ₹1,135 |
| Splendor+ i3S | ₹78,910 | ₹80,045 | ₹1,135 |
| Splendor+ Special Editions | ₹78,580 | ₹81,666 | ₹3,086 |
| Splendor+ 125 Million Edition | ₹80,531 | ₹81,666 | ₹1,135 |
| Splendor+ Flex (vs launch price) | ₹82,710 | ₹84,042 | ₹1,332 |

Current prices for the XTEC variants are ₹82,418 (Drum), ₹85,461 (Disc) and ₹84,549 for the XTEC 2.0 Drum. The HF Deluxe Flex stays at its launch price of ₹72,792. All prices are ex-showroom, Delhi; on-road prices differ by city, insurance and registration. Work out your own figure with the [on-road price calculator](/tools/on-road-price-calculator).

## How big is the increase?

By our calculation, the ₹1,135 rise is about 1.5 per cent on the Drum variant and the ₹3,086 rise on the Special Editions is about 3.9 per cent. Hero has not given an official reason for the revision.

## Splendor+ Flex: the E85 version

The Flex variant uses a different engine tuned for E85 fuel. On E85 it makes 8.6 hp and 8.3 Nm, against 8.02 hp and 8.05 Nm for the E20 versions. That is about 7 per cent more power and 3 per cent more torque.

## Should you buy now?

If you are shortlisting the Splendor+, the price gap between the Drum and i3S is unchanged at ₹1,133, so choose on features rather than the hike. Open the [Splendor+ page](/bikes/hero/splendor-plus) for specs and check the [EMI calculator](/tools/emi-calculator) to see how an extra ₹1,135 to ₹3,086 changes the monthly instalment. Compare against other [Hero motorcycles](/bikes/hero) before you book.

## FAQ

**What is the new Hero Splendor+ price?** ₹78,912 ex-showroom, Delhi, for the Drum variant.

**Which Splendor+ variant got the biggest hike?** The Special Editions, up ₹3,086.

**What is the Splendor+ Flex price?** ₹84,042 ex-showroom.

**Did the HF Deluxe Flex price change?** No, it stays at ₹72,792.

*Percentage increases and the Drum-to-i3S gap are BikeChala calculations from the published prices.*`,
  },
  {
    slug: 'bajaj-pulsar-rs200-updated-launched-rs-1-98-lakh-25-5-hp-tft-quickshifter-usd-fork',
    title: 'Updated Bajaj Pulsar RS200 Launched at ₹1.98 Lakh: 25.5 hp, TFT, Quickshifter, USD Fork — What Changed and How It Compares',
    excerpt: 'Bajaj has updated the Pulsar RS200 with the NS200 upgrades: 25.5 hp, throttle-by-wire with ride modes, traction control, quickshifter, 5-inch TFT and a 37 mm USD fork. Price is ₹1.98 lakh, up ₹17,000. Full changes and rivals.',
    category: 'Market Analysis',
    image: '/images/bikes/bajaj-pulsar-ns200.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-21T08:00:00+05:30').getTime(),
    content: `**Bajaj has launched the updated Pulsar RS200 at ₹1.98 lakh (ex-showroom, Delhi), ₹17,000 more than before. The faired 200 gets the same upgrades the Pulsar NS200 received last month: 25.5 hp, an electronic throttle body with ride modes, traction control, a quickshifter, a 5-inch TFT with Google Maps mirroring and a 37 mm upside-down fork.**

## What changed on the 2026 Pulsar RS200

| Area | Update |
|---|---|
| Engine | 199.5cc liquid-cooled single, 25.5 hp (up 1 hp), 18.7 Nm unchanged |
| Throttle | Electronic throttle body with multiple ride modes |
| Electronics | Traction control and quickshifter |
| Console | 5-inch TFT with Google Maps mirroring, replacing the colour LCD |
| Front suspension | 37 mm upside-down fork, replacing the telescopic fork |
| Other | Adjustable levers, USB Type-C port, hazard switch |

The extra 1 hp is likely linked to the new electronic throttle body, though Bajaj has not said so. See the [Pulsar RS200 page](/bikes/bajaj/pulsar-rs200) and the [NS200](/bikes/bajaj/pulsar-ns200) it now shares hardware with.

## Price and rivals

| Bike | Ex-showroom price |
|---|---|
| Bajaj Pulsar RS200 (updated) | ₹1.98 lakh |
| Hero Karizma XMR | from ₹1.86 lakh |
| KTM RC 200 | ₹2.33 lakh |

The RS200 now costs more than the [Karizma XMR](/bikes/hero/karizma-xmr) but undercuts the RC 200 by about ₹35,000, going by these prices. The Apache RTR 200 4V is another rival in the segment.

## Should you buy it?

The hardware list is now close to bikes costing much more: a USD fork, quickshifter, traction control and a TFT are rare below ₹2 lakh. The ₹17,000 premium buys features that previously needed an aftermarket fix. Estimate the on-road cost with the [on-road price calculator](/tools/on-road-price-calculator) and your monthly outgo with the [EMI calculator](/tools/emi-calculator).

## FAQ

**What is the new Pulsar RS200 price?** ₹1.98 lakh ex-showroom, Delhi.

**How much more does it cost?** ₹17,000.

**How much power does it make?** 25.5 hp and 18.7 Nm.

**Does the RS200 get a quickshifter?** Yes, along with traction control and ride modes.

**Is it the same as the NS200 update?** The RS200 receives the same upgrades as the NS200.

*The price gap to the KTM RC 200 is a BikeChala calculation. The photo shows the Pulsar NS200, which shares these upgrades.*`,
  },
  {
    slug: 'triumph-street-triple-798-rs-launched-india-price-14-39-lakh-specs-vs-765-rs',
    title: 'Triumph Street Triple 798 RS Launched in India at ₹14.39 Lakh: 133 bhp, 183 kg, Ohlins and Brembo Stylema — Specs and What Changed vs 765 RS',
    excerpt: 'Triumph has launched the Street Triple 798 RS in India at ₹14.39 lakh ex-showroom. New 798cc triple with 133 bhp and 86 Nm, 5 kg lighter than the 765 RS, Ohlins STX46, Brembo Stylema and a 7-inch TFT. Full specs, electronics, on-road prices and what it means for buyers.',
    category: 'Market Analysis',
    image: '/images/news/triumph-street-triple-798-rs-vs-765-rs.svg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-19T09:30:00+05:30').getTime(),
    content: `**Triumph has launched the Street Triple 798 RS in India at ₹14.39 lakh (ex-showroom). It gets a new 798cc liquid-cooled inline-triple making 133 bhp and 86 Nm, a new aluminium frame that makes it 5 kg lighter than the 765 RS, a fully adjustable Showa fork, an Ohlins STX46 rear shock, Brembo Stylema brakes and a 7-inch TFT. The launch was announced on 18 November 2026.**

## Triumph Street Triple 798 RS price in India

| Item | Price |
|---|---|
| Ex-showroom | ₹14.39 lakh |
| On-road, Delhi | ₹14,80,354 |
| On-road, Mumbai | ₹16,39,090 |

On-road prices differ by city, insurance and registration. Use our [on-road price calculator](/tools/on-road-price-calculator) and [EMI calculator](/tools/emi-calculator) to work out your own numbers.

## Specifications

| Spec | Street Triple 798 RS |
|---|---|
| Engine | 798cc liquid-cooled inline three-cylinder, revised cylinder head with larger valves |
| Power | 133 bhp at 11,500 rpm (5 bhp more than the 765 RS) |
| Torque | 86 Nm at 9,250 rpm (6 Nm more than the 765 RS) |
| Gearbox | 6-speed with updated Triumph Shift Assist quickshifter |
| Weight | 183 kg ready to ride (5 kg less than the 765 RS) |
| Seat height | 836 mm (unchanged) |
| Frame | New aluminium frame, rear subframe, swingarm and fuel tank |
| Front suspension | Fully adjustable 41 mm Showa Big Piston fork, 120 mm travel |
| Rear suspension | Ohlins STX46 monoshock, 130 mm travel |
| Brakes | Brembo Stylema calipers on twin 310 mm discs |
| Display | 7-inch colour TFT touchscreen (up from 5 inches) |

Triumph also claims about 10% more torque across the rev range than the 765 RS, even though the peak torque gain is 6 Nm.

## Electronics and riding modes

- Seven riding modes: Rain, Road, Sport, Track, Eco and two configurable modes
- Cornering ABS and cornering traction control
- Launch control
- Wireless Apple CarPlay and Android Auto
- Cruise control and USB-C charging
- Adaptive cornering lights

## What changed from the 765 RS

| | Change on the 798 RS |
|---|---|
| Power | +5 bhp |
| Torque | +6 Nm |
| Weight | −5 kg |
| Display | 5-inch to 7-inch TFT |
| Seat height | Unchanged at 836 mm |
| Chassis | New frame, subframe, swingarm and tank |

## What it means for buyers

At ₹14.39 lakh this is a premium middleweight naked, a segment far above entry-level Triumphs such as the [Speed 400](/bikes/triumph/speed-400). Rivals to check include the [Kawasaki Z900](/bikes/kawasaki/z900) and the [Ducati Monster](/bikes/ducati/monster); compare current prices and specs on their pages, because we have not tested the Street Triple against them. If you are choosing within a smaller budget, see our [best cruiser and adventure bikes](/best/best-cruiser-and-adventure-bikes), and for this month's other big launch read our [Himalayan 750 report](/news/royal-enfield-himalayan-750-specs-uk-price-india-launch-motoverse).

## FAQ

**What is the price of the Triumph Street Triple 798 RS in India?** ₹14.39 lakh ex-showroom.

**How much power does it make?** 133 bhp at 11,500 rpm and 86 Nm at 9,250 rpm.

**How is it different from the 765 RS?** 5 bhp and 6 Nm more power and torque, 5 kg lighter, a new frame, Ohlins STX46 rear shock and a 7-inch TFT in place of a 5-inch display.

**What are the riding modes?** Rain, Road, Sport, Track, Eco and two configurable modes, with cornering ABS, cornering traction control and launch control.

*Delivery timing and colours have not been announced.*`,
  },
  {
    slug: 'royal-enfield-himalayan-750-specs-uk-price-india-launch-motoverse',
    title: 'Royal Enfield Himalayan 750: 55 hp Twin, UK Price Revealed, India Launch Expected at Motoverse',
    excerpt: 'Royal Enfield has revealed the Himalayan 750 at EICMA 2026 with a 743cc parallel-twin making 55 hp. UK prices start at £6,999; India timing is not confirmed, though Motoverse in late November is the likely stage. Specs, expected price and what to watch.',
    category: 'Market Analysis',
    image: '/images/bikes/royal-enfield-himalayan-450.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-18T09:30:00+05:30').getTime(),
    content: `**Royal Enfield has revealed the Himalayan 750 at EICMA 2026 in Milan, powered by a new 743cc air/oil-cooled parallel-twin. The company has not confirmed an India launch timeline, but Motoverse 2026, due in late November, is the likely stage for India details.**

## Himalayan 750 specs

| Spec | Himalayan 750 |
| :--- | :--- |
| Engine | 743cc air/oil-cooled parallel-twin |
| Power and torque | 55 hp at 7,000 rpm, 63 Nm at 5,000 rpm |
| Gearbox | 6-speed |
| Suspension | 43 mm Showa USD fork (190 mm travel), Showa monoshock (175 mm travel) |
| Wheels | 19-inch front, 17-inch rear, tubeless, alloy or spoked |
| Brakes | Twin 280 mm front discs, 255 mm rear disc, cornering ABS |
| Seat height | 815 mm standard |
| Ground clearance | 205 mm |
| Weight | 223 kg (Europe), 224 kg (India spec) |
| Fuel tank | 17.8 litres |
| Electronics | Five riding modes, lean-sensitive traction control, cruise control, 4-inch TFT, TPMS |

## UK price and what it says about India

In the UK the alloy-wheel versions are priced at £6,999 (about ₹8.92 lakh), the spoked-wheel version at £7,299 and the top Antarctic Silver version, with GIVI accessories, at £8,699. UK prices include local taxes and are not a guide to the Indian price.

For India, there is no official price. Published expectations vary: Expectations range from ₹4 lakh to ₹5.5 lakh ex-showroom. Treat these as estimates.

## India launch timing

Motoverse 2026 is Royal Enfield's rider festival in Goa. Reports give the dates as 26 to 28 November (with the Himalayan 750 unveil on 26 November) or 27 to 29 November. The dates are not confirmed, so check with Royal Enfield before you plan to attend.

## How it compares with what you can buy today

The Himalayan 750 would sit above the [Himalayan 450](/bikes/royal-enfield/himalayan-450) and [Himalayan 440](/bikes/royal-enfield/himalayan-440) in the line-up. If you are choosing now, browse all [Royal Enfield bikes](/bikes/royal-enfield) or our [best cruiser and adventure bikes](/best/best-cruiser-and-adventure-bikes) list, and use the [on-road price calculator](/tools/on-road-price-calculator) to see what a bike costs after RTO and insurance.`,
  },
  {
    slug: 'eicma-2026-india-bound-bikes-xpulse-450-harley-x350t-italjet-dragster-dates',
    title: 'EICMA 2026 India-Bound Bikes: Hero Xpulse 450, Harley-Davidson X350 T, Italjet Dragster and Launch Dates',
    excerpt: 'Which bikes shown at EICMA 2026 are headed to India? Hero Xpulse 450 (46.7 hp), Harley-Davidson X350 T, Italjet Dragster 300 at India Bike Week on 4-5 December, and what is still unconfirmed.',
    category: 'Market Analysis',
    image: '/images/bikes/hero-xpulse-210.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-18T09:00:00+05:30').getTime(),
    content: `**Several bikes revealed at EICMA 2026 are being lined up for India, but only a few have dates. The Italjet Dragster 300 is confirmed for India Bike Week on 4 and 5 December, the Hero Xpulse 450 is expected soon after its global launch, and the Harley-Davidson X350 T has no confirmed date.**

## India-bound bikes at a glance

| Bike | India timing | Key details |
| :--- | :--- | :--- |
| Hero Xpulse 450 | Hero says India follows shortly after the global launch; likely early 2027 | 421cc single, 46.7 hp, 38 Nm, 6-speed, 225 mm travel, 7-inch TFT |
| Harley-Davidson X350 T | No date; possibly India Bike Week in December | Sub-350cc air/oil-cooled engine; figures not announced |
| Italjet Dragster 300 | India Bike Week, 4-5 December; deliveries from Q2 2027 | 278cc liquid-cooled, 23.8 hp, 26 Nm |
| Italjet Dragster 459 and 700 | India Bike Week (earlier report) | 449cc twin at 47.58 hp; 698cc twin at 68 hp |
| Royal Enfield Himalayan 750 | Possible India debut at Motoverse in late November | 743cc twin, 55 hp, 63 Nm |

## Hero Xpulse 450

The Xpulse 450 is a 421cc single-cylinder adventure bike with 46.7 hp and 38 Nm, a 6-speed gearbox, 225 mm of suspension travel and a 7-inch TFT with Android Auto and Apple CarPlay. It was earlier called the Xpulse 421, and the expected price is around ₹3 lakh, an unofficial estimate. Compare it with the current [Hero Xpulse 210](/bikes/hero/xpulse-210) and [Xpulse 200 4V](/bikes/hero/xpulse-200-4v).

## Harley-Davidson X350 T

Harley-Davidson showed the X350 T at EICMA. No launch date or price has been announced; It could come to India Bike Week in December. For reference, the X440 T starts at ₹2.86 lakh, and you can see the current [Harley-Davidson X440](/bikes/harley-davidson/x440) on BikeChala.

## Italjet Dragster

The Italjet Dragster 300 is confirmed for India Bike Week on 4 and 5 December, with deliveries from the second quarter of 2027. The larger 459 and 700 versions were also tied to the India Bike Week launch in an earlier report. No prices have been announced.

## What is not yet confirmed

Many premium bikes shown at EICMA, including the BMW F 450 R and RR, the Kawasaki Versys 900 and several Ducati and Honda models, have no India date. Kawasaki's KLE650 is "still some time away" for India.

Planning a purchase this season? Our [best cruiser and adventure bikes](/best/best-cruiser-and-adventure-bikes) list covers what is on sale now, and the [EMI calculator](/tools/emi-calculator) helps you estimate monthly payments. For the biggest launch of the month, read our [Himalayan 750 report](/news/royal-enfield-himalayan-750-specs-uk-price-india-launch-motoverse).

*Prices marked expected are estimates, not official.*`,
  },
  {
    slug: 'siam-october-2026-two-wheeler-dispatches-25-78-lakh-scooters-surge-31-percent',
    title: 'Two-Wheeler Dispatches Hit 25.78 Lakh in October 2026: SIAM Data Shows Scooters Up 31.6%, Retail Down 28%',
    excerpt: 'SIAM data shows domestic two-wheeler dispatches rose 16.1% to 25,77,810 units in October 2026, led by scooters (+31.6%), while FADA retail fell 28.35%. Segment data, exports, electric two-wheeler brands and what it means for buyers.',
    category: 'Market Analysis',
    image: '/images/bikes/honda-activa.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-17T06:30:00+05:30').getTime(),
    content: `**Indian manufacturers dispatched 25,77,810 two-wheelers to domestic dealers in October 2026, up 16.1% from 22,20,345 a year earlier, according to data the Society of Indian Automobile Manufacturers (SIAM) released on 13 November. Scooters led the growth with 10,96,756 units, up 31.6%, while motorcycles rose 6.6% to 14,23,118. Retail sales fell the other way: the Federation of Automobile Dealers Associations (FADA) counted 23,21,419 two-wheelers sold, down 28.35%.**

SIAM said automakers shipped more vehicles to dealers ahead of Dhanteras and Diwali, which fell in early November. Last year both Navratri and Diwali fell in October, so retail had a much higher base.

## SIAM October 2026 Two-Wheeler Data at a Glance

| Metric | October 2026 | Change vs October 2025 |
| :--- | :---: | :---: |
| Domestic two-wheeler dispatches | 25,77,810 | +16.1% |
| Scooters | 10,96,756 | +31.6% |
| Motorcycles | 14,23,118 | +6.6% |
| Mopeds | 57,936 | +13% |
| Two-wheeler exports | 5,43,972 | +26.5% |
| April to October dispatches | 1,46,64,622 | +17.4% |
| Three-wheeler dispatches | 1,03,349 | +25.7% |

## Scooters Drive the Growth

Scooters grew almost five times as fast as motorcycles. They made up about 42.5% of domestic two-wheeler dispatches in October (our calculation from SIAM's figures), up from roughly 37.5% a year earlier.

![Domestic two-wheeler dispatches by type in India, October 2026: motorcycles, scooters and mopeds with year-on-year change | BikeChala Analysis](/images/news/october-2026-siam-two-wheeler-dispatch-by-type.svg)

SIAM Director General Rajesh Menon said demand "continues to be supported by improved credit availability and replacement demand across rural and urban markets". If you are choosing between the two types, our [scooter listings](/bikes?category=scooter) and [bike comparison tool](/compare) show prices and specifications side by side, and the [EMI calculator](/tools/emi-calculator) shows what a loan will cost each month.

## Why Dispatches Rose While Retail Fell

Dispatches count bikes sent from factories to dealers, and exports are counted separately. Retail counts bikes sold to customers. In October 2026 the two moved in opposite directions:

- **Dispatches:** 25,77,810 domestic units, up 16.1%.
- **Retail (FADA):** 23,21,419 units, down 28.35% from 32,39,949.

Dispatches were about 2.56 lakh units above retail (25,77,810 minus 23,21,419, our subtraction of the two published totals), which is consistent with dealers stocking up for the November festive days. A year ago retail of 32,39,949 ran well ahead of dispatches of 22,20,345.

![Domestic two-wheeler dispatches compared with retail sales in India, October 2025 and October 2026 | BikeChala Analysis](/images/news/october-2026-siam-dispatch-vs-fada-retail-2w.svg)

SIAM's segment-wise figures leave out data from some manufacturers, and the two bodies count different things, so treat the gap as a direction and not an exact stock figure. Our [October retail analysis](/news/october-2026-two-wheeler-retail-sales-fada-honda-hero-tvs-bajaj) has the FADA numbers brand by brand, including how [Honda](/bikes/honda) moved ahead of [Hero](/bikes/hero) on retail.

## Exports Grew Faster Than Domestic Sales

Two-wheeler exports were 5,43,972 units, up 26.5%, a faster rise than domestic dispatches. Across April to October, domestic dispatches reached 1,46,64,622 units, 17.4% above the same months last year. Three-wheeler dispatches rose 25.7% to 1,03,349 units, with passenger carriers up 26.9%.

## Electric Two-Wheelers: TVS and Bajaj Lead

Registration data compiled from FADA's report shows electric two-wheelers reached 2,24,104 units in October, up 48.5% from 1,50,896 a year earlier, and about 9.7% of all two-wheeler registrations.

![Electric two-wheeler sales by brand in India, October 2026: TVS, Bajaj, Ather, Hero Vida, Ola Electric and Greaves | BikeChala Analysis](/images/news/october-2026-electric-two-wheeler-sales-by-brand.svg)

- **[TVS Motor](/bikes/tvs/iqube):** 60,494 units, a 27.0% share, up 94.7%.
- **[Bajaj Auto](/bikes/bajaj/chetak-3001):** 49,127 units, a 21.9% share, up 51.3%.
- **[Ather Energy](/bikes/ather):** 31,833 units, up 5.2%.
- **[Hero Vida](/bikes/hero/vida-v2-plus):** 29,958 units, up 81.6%.
- **[Ola Electric](/bikes/ola-electric):** 12,098 units, down 26.4%, the only large brand to fall.

For a shortlist of models, see our list of the [best electric scooters](/best/best-electric-scooters).

## Early November: Mumbai Registrations

Mumbai's Wadala, Tardeo and Borivali RTOs registered more than 7,200 two-wheelers in the first ten days of November (Wadala 2,977, Tardeo 2,222, Borivali 2,088), and the city passed 9,500 two-wheeler registrations overall, according to the Free Press Journal. This is one city and the report gives no comparison with last year, so it is a sign of festive buying and not a national figure.

## Cars Showed the Same Split

Passenger vehicles followed a similar pattern. Domestic car dispatches hit a record 5,19,060 units, up 12.4%, while retail fell 14.23%. Our sister site CarChala covers it in its [SIAM car dispatch analysis](https://carchala.com/news/siam-october-2026-passenger-vehicle-dispatches-record-5-19-lakh-retail-gap-dhanteras), including what Maruti, Tata, Hyundai and Mahindra said about Dhanteras deliveries.

## What This Means for Bike Buyers

Higher dispatches mean showrooms entered the festive days well stocked, which gives buyers more choice of variants and colours. Dhanteras and Diwali offers are worth comparing across dealers, and the on-road price matters more than the ex-showroom price, so use our [on-road price calculator](/tools/on-road-price-calculator) before you book.

## What to Watch Next

FADA's November retail figures, due in early December, will show how much of October's gap was sold in the festive days. SIAM's November dispatch data follows in mid-December.

*Data sources: [SIAM October 2026 data via ETV Bharat](https://www.etvbharat.com/en/business/domestic-pv-dispatches-grow-12-percent-in-october-2026-two-wheeler-sales-up-16-percent-siam-enn26111304363), [Business Today](https://www.businesstoday.in/auto/story/auto-industry-posts-record-october-sales-as-passenger-vehicles-cross-5-lakh-mark-2-wheelers-grow-16-567320-2026-11-13), [Daily Excelsior](https://www.dailyexcelsior.com/domestic-pv-dispatches-grow-12-pc-in-oct-two-wheeler-sales-up-16-pc-siam/); FADA October 2026 retail data and [CarHP](https://carhp.in/bike-news/two-wheeler-sales-in-october-2026-honda-leads-tvs-tops-ev-market) for electric two-wheeler registrations; [Free Press Journal](https://www.freepressjournal.in/mumbai/diwali-2026-mumbai-records-over-9500-two-wheeler-registrations-in-first-10-days-of-november-as-festive-vehicle-sales-surge) for Mumbai.*`,
  },
  {
    slug: 'october-2026-two-wheeler-retail-sales-fada-honda-hero-tvs-bajaj',
    title: 'October 2026 Two-Wheeler Retail Sales: 23.21 Lakh Units, Honda Edges Past Hero as Diwali Shifts to November',
    excerpt: 'FADA reports 23,21,419 two-wheelers retailed in October 2026, down 28.35% year on year but up 29.67% on September. Brand-wise retail for Honda, Hero, TVS and Bajaj, rural vs urban demand, EV share and what dealers expect in November.',
    category: 'Market Analysis',
    image: '/images/bikes/honda-shine.jpg',
    author: 'BikeChala Team',
    timestamp: new Date('2026-11-14T06:58:00+05:30').getTime(),
    content: `**India's two-wheeler retail sales were 23,21,419 units in October 2026, down 28.35% from 32,39,949 a year earlier but up 29.67% from 17,90,188 in September, according to the Federation of Automobile Dealers Associations (FADA). FADA president Sai Giridhar called the year-on-year fall "almost entirely optical": October 2025 had Navratri, Diwali and pent-up demand after the GST 2.0 rate cuts, while this year Dhanteras and Diwali fall in November.**

Honda Motorcycle & Scooter India moved ahead of Hero MotoCorp as the top retailer of the month. Here is what the numbers show, brand by brand.

## October 2026 Two-Wheeler Retail at a Glance

| Metric | October 2026 |
| :--- | :---: |
| Total two-wheeler retail (FADA) | 23,21,419 |
| Change vs October 2025 | -28.35% |
| Change vs September 2026 | +29.67% |
| April to October 2026 (FY27 so far) | 1,33,79,362 (+7.81%) |
| Navratri period retail | 8,40,696 (-2.02% YoY) |
| Electric share of retail | 9.65% |

Two-wheelers made up about 73% of the 31,72,466 vehicles retailed across all categories in October. October 2026 was still the second-best October on record, and the first seven months of the financial year are 7.81% ahead of last year.

The Navratri period itself was close to last year: 8,40,696 units against 8,58,027 in 2025, a fall of just 2.02%. That is one reason FADA reads the October gap as a shift in timing.

## Brand-Wise Retail: Honda Takes the Lead

![Two-wheeler retail sales by brand in India, October 2026: Honda, Hero MotoCorp, TVS, Bajaj, Royal Enfield, Suzuki, Yamaha | BikeChala Analysis](/images/news/october-2026-two-wheeler-retail-by-brand.svg)

| Brand | Retail units | Market share | Change vs Oct 2025 |
| :--- | :---: | :---: | :---: |
| Honda Motorcycle & Scooter India | 6,37,630 | 27.47% | -25.06% |
| Hero MotoCorp | 5,98,433 | 25.78% | -40.56% |
| TVS Motor | 4,58,303 | 19.74% | -19.9% |
| Bajaj Auto | 2,09,634 | 9.03% | -37.5% |
| Royal Enfield | 1,23,982 | 5.34% | n/a |
| Suzuki Motorcycle India | 1,20,931 | 5.21% | n/a |
| India Yamaha Motor | 79,001 | 3.40% | n/a |

- **Honda** retailed 39,000 more units than Hero. A year earlier Hero led Honda by about 1.56 lakh units. Honda's share rose from 26.26% to 27.47%.
- **Hero MotoCorp** fell furthest among the big four, down 40.56% from 10,06,796 units. Its share dropped from 31.07% to 25.78%.
- **TVS Motor** held up best of the four, down 19.9%, and its share rose from 17.67% to 19.74%.
- **Bajaj Auto** retail fell about 37.5%, and its share slipped from 10.35% to 9.03%.

![Year-on-year change in two-wheeler retail for Hero, Bajaj, Honda and TVS compared with the overall market, October 2026 | BikeChala Analysis](/images/news/october-2026-two-wheeler-yoy-by-brand.svg)

## Dispatches Tell a Different Story

Company-reported dispatches to dealers, which include exports, grew in October. Hero MotoCorp reported 7,05,084 units (up 16.58% from 6,04,829), Honda 6,64,831 (up 11.00%), TVS 5,14,764 (up 22.10%), Bajaj 2,92,885 (up 9.91%), Suzuki 1,24,599 (up 20.44%) and Royal Enfield 1,21,527 (up 4.00%).

Dispatches and retail measure different things. Dispatches count bikes sent to dealers, exports included, while retail counts bikes sold to customers. Bajaj and TVS ship large export volumes (2,08,309 and 1,55,915 units in October), so their dispatch numbers are not comparable with domestic retail. Hero's dispatches rose 16.58% while its retail fell 40.56%, so dealers received more bikes than they sold in the month.

## Rural Demand Fell More Than Urban

- **Rural retail** fell 33.97% year on year and rose 31.00% from September. Rural areas made up 52.9% of two-wheeler retail.
- **Urban retail** fell 20.77% year on year and rose 28.21% from September.

FADA sees much of this as demand pushed into November rather than lost. Dealers also pointed to deficient rains and a weak kharif crop, the fading of last year's GST price advantage after manufacturers raised prices, and a possible lull after the festive season. About 31% of dealers said the first repo-rate increase in more than three years had a moderate or material effect on financing costs and EMIs.

## Electric Two-Wheelers: Share Rises on Last Year

![Electric share of two-wheeler retail in India: October 2025, September 2026 and October 2026 | BikeChala Analysis](/images/news/october-2026-electric-two-wheeler-share.svg)

Electric two-wheelers took 9.65% of retail in October 2026, up from 4.66% a year ago but down from 11.58% in September. That works out to about 2.24 lakh units, an estimate based on FADA's share figures. Petrol and ethanol bikes held 90.30%.

- **Ather Energy:** 31,833 units, a 1.37% share, up from 0.93%
- **Ola Electric:** 12,098 units, down about 26%
- **Greaves Electric Mobility:** 10,839 units, up about 40%
- **River:** 6,817 units, up nearly 274%
- **BGauss:** 5,556 units, up about 81%

FADA said electric two-wheeler retail was limited by availability, not demand, and electric vehicles across all categories reached a record of about 3.55 lakh units in October.

## What Dealers Expect Next

FADA says the real verdict on demand will come from November's Diwali numbers rather than October's base-distorted ones. Dealer sentiment for November and the next three months is "cautiously optimistic".

- **November:** 51.65% of dealers expect growth, 34.71% expect flat sales and 13.64% expect a decline.
- **November to January:** 50.41% expect growth, 40.08% flat and 9.50% a decline. Two-wheeler dealers were the most cautious segment over this three-month period.

## What This Means for Bike Buyers

Dhanteras and Diwali fall in November, which is when most festive offers are likely to be at their strongest. If you are planning a purchase, check the on-road price rather than the ex-showroom price, and use our [on-road price calculator](/tools/on-road-price-calculator) and [EMI calculator](/tools/emi-calculator) to compare. Higher financing costs make the loan rate worth comparing across lenders. To shortlist a bike, start with our [compare tool](/compare).

*Data sources: FADA October 2026 two-wheeler retail data (6 November 2026) and company dispatch reports as compiled by Autocar India and Autocar Professional.*

**Update, 17 November 2026:** SIAM's October data, released on 13 November, shows domestic two-wheeler dispatches at 25,77,810 units, up 16.1%, with scooters up 31.6%. Read the [SIAM dispatch analysis](/news/siam-october-2026-two-wheeler-dispatches-25-78-lakh-scooters-surge-31-percent) for how that compares with the retail figures above.`,
  },
  {
    slug: 'how-to-read-bike-specs',
    title: 'How to Read a Bike Spec Sheet: What Actually Matters',
    excerpt: 'Engine size, PS, Nm, kerb weight, seat height, ABS — what each number means and which ones should change your decision.',
    category: 'Guide',
    author: 'BikeChala Team',
    timestamp: at('2026-11-04'),
    content: `A spec sheet is a wall of numbers. Most of them matter less than the brochure suggests, and a few matter a lot. Here is how to read one quickly.

## Engine size (cc)

Displacement tells you how big the engine is, not how fast the bike feels. A 150 cc sports bike and a 150 cc commuter can feel completely different because of tuning, gearing and weight. Use cc to group bikes (110, 125, 150, 200, 350 and up), then look at power and torque to compare within a group.

## Power (PS or bhp) and torque (Nm)

- **Power** decides how quickly the bike keeps accelerating and how relaxed it feels at highway speed.
- **Torque** decides how strongly it pulls from low speeds, which matters more in stop-and-go city riding.
- Indian brochures mix **PS** and **bhp**. They are close but not identical: 1 PS is about 0.986 bhp. Do not compare a PS figure directly with a bhp figure for tight calls.
- Check the **rpm** at which the peak figure arrives. A bike making its peak torque low in the rev range is easier to ride in traffic.

## Kerb weight and seat height

Kerb weight includes fuel and fluids. A lighter bike is easier to manoeuvre, park and ride in traffic. Seat height tells you whether you can plant your feet; sit on the bike if you can, because the shape of the seat matters as much as the number.

## Brakes and ABS

- **CBS** (combined braking) links front and rear brakes on smaller bikes.
- **Single-channel ABS** works on the front wheel only.
- **Dual-channel ABS** works on both wheels and is worth paying for on anything quick or heavy, especially if you ride in the rain.

## Fuel tank and mileage

Multiply tank size by claimed mileage for a rough range, then take 10–20% off for real riding. A bigger tank means fewer fuel stops on long trips, but also more weight.

## Quick checklist

1. Group by engine size and category, not by brand.
2. Compare power and torque inside that group.
3. Insist on ABS if the bike is quick, heavy or you ride in the rain.
4. Sit on it for seat height, reach and weight feel.
5. Check the price is ex-showroom, then work out the on-road price.

Use our [compare tool](/compare) to put two bikes side by side, with the better number in each row highlighted.`,
  },
  {
    slug: 'claimed-vs-real-world-mileage',
    title: 'Claimed vs Real-World Mileage: Why Your Bike Gives Less',
    excerpt: 'The brochure number comes from a lab test. Here is why real riding gives less, and how to get closer to it.',
    category: 'Guide',
    author: 'BikeChala Team',
    timestamp: at('2026-11-03'),
    content: `Every bike in India carries a certified mileage figure, usually called ARAI mileage. It is a useful way to compare bikes because every bike goes through the same procedure. It is not a prediction of what you will see in your own riding.

## Why the number is optimistic

The certification is done on a controlled test cycle: a fixed speed pattern, a light rider, no wind, no hills and no heavy traffic. Real roads add stop-and-go riding, rough surfaces, a heavier rider and luggage, headwinds and AC-less summer heat.

## What real-world usually looks like

Most owners see somewhat less than the claim, and the gap is bigger for powerful bikes ridden hard than for small commuters ridden gently. Treat the claimed figure as a way to **rank** bikes, and plan your running cost with a lower number. Our [running-cost calculator](/tools/fuel-cost-calculator) lets you enter your own real-world figure.

## How to get closer to the claim

- **Tyre pressure:** Low pressure is the most common and cheapest cause of poor mileage.
- **Smooth throttle:** Hard acceleration and late braking cost more fuel than steady riding.
- **Right gear:** Do not labour the engine in a high gear or rev it in a low one.
- **Service on time:** A dirty air filter, old spark plug or a dry chain all drag mileage down.
- **Chain care:** Clean and lubricate it regularly.
- **Weight and speed:** Luggage and sustained high speed both hurt.

## Comparing bikes fairly

When you compare two bikes on mileage, compare them within the same engine size and use the same source for both. A 5% difference on paper is well inside the range that riding style and road conditions will swamp.`,
  },
  {
    slug: 'electric-scooter-buying-guide',
    title: 'Electric Scooter Buying Guide: Range, Battery and Charging',
    excerpt: 'Claimed range, battery size, charging time and warranty — the questions to ask before you buy an electric two-wheeler.',
    category: 'Guide',
    author: 'BikeChala Team',
    timestamp: at('2026-11-02'),
    content: `Electric scooters are cheap to run and simple to ride, but their spec sheets use different terms from petrol bikes. This guide covers what to check.

## Range: claimed versus real

The range in the brochure is measured on a test cycle under ideal conditions. Real-world range is lower and depends on speed, rider weight, road gradient, temperature and riding mode. A sensible approach is to take your daily distance, add a comfortable buffer, and choose a scooter whose claimed range comfortably exceeds that. If you ride about 40 km a day and want to charge every two or three days, you need considerably more range than 40 km on paper.

## Battery capacity (kWh)

Capacity is the size of the fuel tank. A bigger battery gives more range but costs more and takes longer to charge. Compare **kWh** alongside range: two scooters with the same claimed range but different battery sizes are being driven very differently.

## Charging

- **Home charging** from a normal socket is the main way most owners charge. Ask how long a full charge takes and whether a portable charger is included.
- **Fast charging** may be an extra-cost accessory or only available on some variants, so check the variant you are buying.
- Look at the **0 to 80%** time rather than 0 to 100%; the last stretch is always slower.

## Warranty

Battery warranty is the single most important line on the page, because the battery is the most expensive part. Compare the **years and the kilometre limit**, and read what the warranty counts as failure, since many cover capacity loss only below a stated threshold.

## Battery-as-a-service pricing

Some brands list a lower price with the battery rented separately. The headline price looks attractive, but you pay a recurring fee, so work out the total cost over the years you will own the scooter.

## Questions to ask the dealer

1. What is the on-road price, and are any subsidies already included?
2. What does the battery warranty cover, in years and kilometres?
3. Is the charger included, and what is the real charging time?
4. Where is the nearest authorised service centre?

Browse our [electric scooter ranking](/best/best-electric-scooters) or compare two models side by side with the [compare tool](/compare).`,
  },
  {
    slug: 'how-on-road-price-is-calculated',
    title: 'Ex-Showroom vs On-Road Price: What You Really Pay for a Bike',
    excerpt: 'The price on the brochure is not the price you pay. Here is how ex-showroom becomes on-road, and what to ask your dealer.',
    category: 'Guide',
    author: 'BikeChala Team',
    timestamp: at('2026-11-01'),
    content: `The number you see on a manufacturer's website or a comparison page is the **ex-showroom price**. It is the starting point, not the bill.

## What gets added

- **Registration and road tax:** Charged by your state's transport authority. The rate depends on the state and often on the bike's price or engine size.
- **Insurance:** Third-party cover is mandatory. Comprehensive cover costs more and protects your own bike too.
- **Other charges:** Handling or documentation fees, high-security number plate (HSRP) charges in some states, and optional accessories or extended warranty the dealer may offer.

So: **on-road price = ex-showroom + registration and road tax + insurance + other charges.**

## Why prices differ between cities

Ex-showroom prices differ slightly by city because of local taxes, and road tax rates differ widely by state. The Delhi ex-showroom prices on this site are a reference point, not a quote for your city.

## What to ask for

1. A written, itemised on-road price, not a verbal total.
2. Which insurance cover is included, and whether you can choose your own insurer.
3. Which accessories are bundled, and whether they are optional.
4. Whether any offers, exchange bonus or festival discount apply.

## Financing

If you take a loan, the lender may charge a processing fee and the bike will be registered with them as hypothecation until the loan is paid off. Use the [EMI calculator](/tools/emi-calculator) to see monthly payments and total interest for different down payments and tenures.

Our [on-road price calculator](/tools/on-road-price-calculator) gives a rough estimate using rates you can edit to match your state and dealer quote.`,
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export function readingTimeMinutes(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatPublishedDate(timestamp: number) {
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(timestamp));
}

function headingSlug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 60);
}

/** "## Heading" lines of a markdown body → table-of-contents entries with stable ids. */
export function extractHeadings(markdown = '') {
  const seen = new Map<string, number>();
  return markdown
    .split('\n')
    .map((line) => line.match(/^##\s+(.+?)\s*#*\s*$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => {
      const text = m[1].replace(/[*_`[\]]/g, '').trim();
      const base = headingSlug(text) || 'section';
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      return { text, id: n ? `${base}-${n}` : base };
    });
}
