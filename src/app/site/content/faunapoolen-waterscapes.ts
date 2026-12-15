const ROOT = '/assets/images/faunapoolen/editorial/water-garden-';

function photo(name: string, alt: string) {
  const src = ROOT + name + '.webp';
  return { src, srcset: ROOT + name + '-small.webp 768w, ' + src + ' 1536w', alt };
}

export const WATER_GARDEN = {
  title: $localize`:@@site.waterGarden.title:Fall in love with your garden again.`,
  intro: $localize`:@@site.waterGarden.intro:What would make you linger a little longer? A fountain you can hear from the kitchen, or a pond you can see from your favourite chair? We design and build water features to suit your garden.`,
  contact: $localize`:@@site.waterGarden.contact:Let’s plan your water garden`,
  plan: $localize`:@@site.waterGarden.plan:How we design and build your water garden`,
  questions: $localize`:@@site.waterGarden.questions:Questions about garden ponds and fountains`,
  closing: $localize`:@@site.waterGarden.closing:Imagine coming home to this.`,
  closingBody: $localize`:@@site.waterGarden.closingBody:You come home with a head full of things to do. Then you hear water spilling over stone and catch a flash of red and white as a koi glides past the lilies. You sit down for five minutes.`,
  closingLine: $localize`:@@site.waterGarden.closingLine:Half an hour later, you’re still there.`,
  opening: photo(
    'opening',
    $localize`:@@site.waterGarden.openingAlt:Water trickles over a mossy stone beside a fern.`,
  ),
  invitation: $localize`:@@site.waterGarden.invitation:Where would water fit in your garden?`,
  invitationBody: $localize`:@@site.waterGarden.invitationBody:We build garden ponds across Sweden, including Skåne, Halland, Blekinge and Småland. We also work in Denmark and the rest of the EU. Tell us where your garden is and we’ll talk through your ideas and budget on a free first call.`,
  processImage: '/assets/images/faunapoolen/editorial/aftercare-evening.webp',
  terrace: photo(
    'closing',
    $localize`:@@site.waterGarden.closingAlt:A red and white koi swims past two bubbling stone fountains. A woman has coffee on the terrace beyond.`,
  ),
  features: [
    {
      id: 'fountain',
      label: $localize`:@@site.waterGarden.fountain.label:Fountains and waterfalls`,
      title: $localize`:@@site.waterGarden.fountain.title:The sound of water by your terrace`,
      body: $localize`:@@site.waterGarden.fountain.body:Open the kitchen window and listen to water spilling over the rim of a glazed urn. For a softer sound, we can set a pair of bubbling stones among the flowers. If you like a livelier splash, a pondless waterfall can tumble over rocks and disappear into the gravel at your feet.`,
      image: photo(
        'fountain',
        $localize`:@@site.waterGarden.fountain.alt:Ripples spread to the rim of a glazed fountain urn.`,
      ),
    },
    {
      id: 'pond',
      label: $localize`:@@site.waterGarden.pond.label:Garden ponds`,
      title: $localize`:@@site.waterGarden.pond.title:A closer look at garden life`,
      body: $localize`:@@site.waterGarden.pond.body:A water lily opens in the morning. By lunchtime a blackbird is bathing in the shallows. Even without fish, a garden pond is full of life. We shape the edges around the plants you want to keep and leave enough open water to catch the reflection of the sky.`,
      image: photo(
        'pond',
        $localize`:@@site.waterGarden.pond.alt:A white water lily opens in the morning light.`,
      ),
    },
    {
      id: 'koi',
      label: $localize`:@@site.waterGarden.koi.label:Koi ponds`,
      title: $localize`:@@site.waterGarden.koi.title:Get to know each fish`,
      body: $localize`:@@site.waterGarden.koi.body:Step up to the water and a flash of red and white glides towards you. Soon you know which koi comes first at feeding time and which hangs back in the shade. When we build your koi pond, we leave room for you to sit close to the water and watch the fish.`,
      image: photo(
        'koi',
        $localize`:@@site.waterGarden.koi.alt:A red and white koi glides just below the surface.`,
      ),
    },
  ],
  steps: [
    {
      number: '01',
      title: $localize`:@@site.waterGarden.listen.title:Tell us about your garden`,
      body: $localize`:@@site.waterGarden.listen.body:Tell us where you like to sit, what you’d love to see or hear and what you want to spend.`,
    },
    {
      number: '02',
      title: $localize`:@@site.waterGarden.design.title:Choose a design together`,
      body: $localize`:@@site.waterGarden.design.body:We compare options for your space and explain the cost and upkeep before you decide.`,
    },
    {
      number: '03',
      title: $localize`:@@site.waterGarden.enjoy.title:Enjoy the water`,
      body: $localize`:@@site.waterGarden.enjoy.body:We build your water feature and show you how to look after it, season by season.`,
    },
  ],
  faq: [
    {
      id: 'price',
      question: $localize`:@@site.waterGarden.price.question:What does a garden pond cost?`,
      answer: $localize`:@@site.waterGarden.price.answer:The cost of installing a garden pond depends on how much soil we need to move, which stone you choose and how we filter the water. We’ll talk through the options and give you a quote before you decide.`,
    },
    {
      id: 'space',
      question: $localize`:@@site.waterGarden.space.question:Can I have a pondless waterfall?`,
      answer: $localize`:@@site.waterGarden.space.answer:Yes. Water flows over the rocks into a hidden reservoir beneath the gravel. A pump sends it back to the top of the waterfall, so you can enjoy the sound of running water without making room for an open pond.`,
    },
    {
      id: 'care',
      question: $localize`:@@site.waterGarden.care.question:Do I have room for a fountain?`,
      answer: $localize`:@@site.waterGarden.care.answer:Even in a small garden, you can often fit a bubbling stone in a flower bed or a fountain in a glazed pot beside your favourite chair. Leave room to reach the pump, clear away leaves and top up the water.`,
    },
    {
      id: 'winter',
      question: $localize`:@@site.waterGarden.winter.question:What happens in winter?`,
      answer: $localize`:@@site.waterGarden.winter.answer:Winter care depends on the equipment, local temperatures and whether you keep fish. We explain what to do before the first frost.`,
    },
    {
      id: 'fish',
      question: $localize`:@@site.waterGarden.fish.question:How big should a koi pond be?`,
      answer: $localize`:@@site.waterGarden.fish.answer:Start with how many koi you want to keep and how big they’ll grow. We use that to work out how much water they’ll need, then plan the depth and filtration. We’ll show you how to test the water and care for your koi.`,
    },
    {
      id: 'rain',
      question: $localize`:@@site.waterGarden.rain.question:Can we collect rainwater too?`,
      answer: $localize`:@@site.waterscapes.rainwater.body:Yes. We can filter rainwater from your roof and store it underground. You can use it to water the garden or to top up a fountain or waterfall.`,
    },
  ],
} as const;
