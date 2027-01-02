const residentialCap =
  'While licensing is pending, Chaffee takes residential jobs up to $1,999, and bigger replacements get a referral.';

export const fasciaSoffit = {
  slug: 'fascia-soffit-repair',
  path: '/fascia-soffit-repair',
  title: 'Fascia and Soffit Repair in Fort Smith',
  metaTitle: 'Fascia and Soffit Repair in Fort Smith | Chaffee Exteriors',
  metaDescription:
    'Soft fascia, stained soffits, pests, or water at the roofline in Fort Smith? See the signs, what repair can fix, and how to call or send a request.',
  eyebrow: 'FASCIA AND SOFFIT / FORT SMITH, AR',
  headline: 'Fascia and soffit repair.\nWhen the roofline is failing.',
  intro:
    'Fascia is the board behind the gutter. Soffit is the underside of the roof overhang. Call or send the form and we will look at the damage, explain whether repair is the right next step, and confirm a written price before any work starts.',
  signs: [
    ['Soft, spongy, or crumbling wood', 'Press near the gutter line. Fascia that flakes, dents, or feels wet has usually taken on water for a while.'],
    ['Peeling paint or dark stains', 'Paint that lifts off the fascia, or brown streaks on the soffit, often means water is sitting behind the gutter or leaking at a joint.'],
    ['Gutters pulling away', 'Hangers need solid wood. If the fascia is rotten, the gutter sags, overflows, and dumps water down the wall.'],
    ['Pests or open holes', 'Wasps, birds, squirrels, or bats use gaps in soffit and fascia. Look for chewed wood, nests, droppings, or daylight at the eaves.'],
    ['Water inside or in the attic', 'Stains on the soffit underside, a musty smell, or damp insulation near the eaves can mean the overhang is no longer keeping rain out.'],
  ],
  costs: {
    heading: 'What fascia and soffit repair costs',
    intro:
      'Every figure in this section is a published average from a third-party source, not a quote from Chaffee Exteriors. A free inspection gives the real price for your roofline.',
    residentialCap,
    figures: [
      {
        title: 'Arkansas typical repair',
        amount: 'About $1,485, with a range of about $664 to $2,009.',
        sourceLabel: 'Koira state estimate',
        href: 'https://www.koira.ai/costs/fascia-and-soffit-repair',
      },
      {
        title: 'Small, localized repair',
        amount: '$225 to $600.',
        sourceLabel: 'Fixr, via SidingProMatch',
        href: 'https://sidingpromatch.com/blog/soffit-and-fascia-replacement-cost/',
      },
      {
        title: 'Replacing fascia and soffit together',
        amount: '$9 to $34 per linear foot, or $900 to $6,800 for the 100 to 200 feet most homes have.',
        sourceLabel: 'HomeGuide, via Calc My Roof',
        href: 'https://calcmyroof.com/cost/soffit-and-fascia-cost/',
      },
      {
        title: 'Fascia alone or soffit alone',
        amount: 'Fascia alone: $5 to $12 per foot. Soffit alone: $4 to $22 per foot.',
        sourceLabel: 'HomeGuide, via Calc My Roof',
        href: 'https://calcmyroof.com/cost/soffit-and-fascia-cost/',
      },
    ],
    drivers:
      'Price moves with length; material, wood versus aluminum or vinyl; rot behind the board or in the rafter tails; and gutters coming off and going back up.',
    close:
      'A free inspection gives the real price. Call or send the form and we will look at the wood.',
  },
  faqs: [
    [
      'Is this fascia or soffit damage, or a gutter problem?',
      'Often both. Overflowing or leaking gutters wet the fascia. Rotten fascia then lets the gutter sag and leak more. Soffit stains, holes, or pests point to the underside of the overhang. We look at the wood and the gutter together and tell you which one is driving the damage.',
    ],
    [
      'What is the difference between fascia and soffit?',
      'The fascia is the board the gutter hangs on. The soffit is the panel under the roof overhang. Some people search for facia repair when they mean fascia repair. It is the same board.',
    ],
    [
      'Will fascia or soffit repair fix the problem?',
      'Repair can stop water from getting behind the gutter and into the roof edge when damaged wood is the cause. It will not fix a roof leak, a clogged gutter by itself, or water already inside the house. If pests made the openings, the pests need to be handled too. We are not a pest control company. We explain what we can repair and what needs a different trade.',
    ],
    [
      'Why call Chaffee Exteriors?',
      'Chaffee Exteriors is an owner-operated Fort Smith business. We already check fascia when a gutter is sagging or leaking. You get a straight look at the wood, a written price before work starts, and no pressure to buy a service you do not need.',
    ],
    [
      'What does fascia and soffit repair cost?',
      'A published average for fascia and soffit repair in Arkansas is about $1,485, with a range of about $664 to $2,009, according to the Koira state estimate. That figure is a published average, not a quote. A free inspection gives the real price. ' + residentialCap,
    ],
    [
      'Do you have reviews or job photos for this work?',
      'Not on this site yet. We do not invent reviews, ratings, or before-and-after photos. Ask when you call if you want to talk through how we work.',
    ],
    [
      'How do I get started?',
      'Call (479) 492-4232 or send the form on this page. Include the address and what you are seeing. A preferred date is a request, not a confirmed appointment.',
    ],
  ] as [string, string][],
};
