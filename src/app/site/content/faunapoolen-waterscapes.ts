const ROOT = '/assets/images/faunapoolen/editorial/water-garden-';

function photo(name: string, alt: string) {
  const src = ROOT + name + '.webp';
  return { src, srcset: ROOT + name + '-small.webp 768w, ' + src + ' 1536w', alt };
}

export const WATER_GARDEN = {
  title: $localize`:@@site.waterGarden.title:Fall in love with your garden again.`,
  intro: $localize`:@@site.waterGarden.intro:You’ve put a lot into your garden. What would make you linger there a little longer? We’ll help you find the right spot for a fountain, a small waterfall or a pond you can watch from your favourite chair.`,
  contact: $localize`:@@site.waterGarden.contact:Let’s plan your water garden`,
  plan: $localize`:@@site.waterGarden.plan:From an idea to your favourite spot`,
  questions: $localize`:@@site.waterGarden.questions:Planning your water garden`,
  closing: $localize`:@@site.waterGarden.closing:Imagine coming home to this.`,
  closingBody: $localize`:@@site.waterGarden.closingBody:You come home with a head full of things to do. Then you hear water spilling over stone and catch a flash of red and white as a koi glides past the lilies. You sit down for five minutes.`,
  closingLine: $localize`:@@site.waterGarden.closingLine:Half an hour later, you’re still there.`,
  opening: photo(
    'opening',
    $localize`:@@site.waterGarden.openingAlt:Water trickles over a mossy stone beside a fern.`,
  ),
  invitation: $localize`:@@site.waterGarden.invitation:Where would water fit in your garden?`,
  invitationBody: $localize`:@@site.waterGarden.invitationBody:A fountain by the terrace or a pond under the kitchen window? Let’s talk through your ideas and budget on a free first call.`,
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
      body: $localize`:@@site.waterGarden.fountain.body:Open the kitchen window and you can hear water spilling over the rim of a glazed urn. Beside your terrace, a pair of bubbling stones makes a softer sound. If you prefer a livelier splash, we can build a short waterfall that disappears into gravel. The water circulates beneath the stones, so you can keep the flower bed around it.`,
      image: photo(
        'fountain',
        $localize`:@@site.waterGarden.fountain.alt:Ripples spread to the rim of a glazed fountain urn.`,
      ),
    },
    {
      id: 'pond',
      label: $localize`:@@site.waterGarden.pond.label:Garden ponds`,
      title: $localize`:@@site.waterGarden.pond.title:A closer look at garden life`,
      body: $localize`:@@site.waterGarden.pond.body:A pond gives you something new to notice each time you look out. A water lily unfolds in the morning. By lunchtime a blackbird is bathing in the shallows. We shape the edge around the plants you love and leave a patch of open water to catch the sky, right where you can see it from your favourite chair.`,
      image: photo(
        'pond',
        $localize`:@@site.waterGarden.pond.alt:A white water lily opens in the morning light.`,
      ),
    },
    {
      id: 'koi',
      label: $localize`:@@site.waterGarden.koi.label:Koi ponds`,
      title: $localize`:@@site.waterGarden.koi.title:Get to know each fish`,
      body: $localize`:@@site.waterGarden.koi.body:Step up to the water and a flash of red and white glides towards you. Before long you know which koi comes first at feeding time and which hangs back in the shade. We leave a clear spot at the edge where you can sit close to the fish. We plan the depth and filtration around your koi and show you how to care for them.`,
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
      question: $localize`:@@site.waterGarden.price.question:What will it cost?`,
      answer: $localize`:@@site.waterGarden.price.answer:A single fountain usually costs less to install than a pond. The biggest differences come from how much we need to dig, the stone you choose and the filtration you need. We’ll give you a quote for your garden before you decide.`,
    },
    {
      id: 'space',
      question: $localize`:@@site.waterGarden.space.question:What fits in a small garden?`,
      answer: $localize`:@@site.waterGarden.space.answer:A bubbling stone can sit in an existing flower bed. A short waterfall can run into a buried reservoir without an open pond.`,
    },
    {
      id: 'care',
      question: $localize`:@@site.waterGarden.care.question:How much care does it need?`,
      answer: $localize`:@@site.waterGarden.care.answer:For a fountain, clear away leaves, top up the water and check the pump. A pond also needs seasonal plant care. With koi, allow time for feeding and regular water tests.`,
    },
    {
      id: 'winter',
      question: $localize`:@@site.waterGarden.winter.question:What happens in winter?`,
      answer: $localize`:@@site.waterGarden.winter.answer:Winter care depends on the equipment, local temperatures and whether you keep fish. We explain what to do before the first frost.`,
    },
    {
      id: 'fish',
      question: $localize`:@@site.waterGarden.fish.question:Can I have a pond without fish?`,
      answer: $localize`:@@site.waterGarden.fish.answer:Yes. We can design the pond around water lilies, shallow edges for visiting birds and a patch of open water to reflect the sky.`,
    },
    {
      id: 'rain',
      question: $localize`:@@site.waterGarden.rain.question:Can we collect rainwater too?`,
      answer: $localize`:@@site.waterscapes.rainwater.body:Yes. We can filter rainwater from your roof and store it underground. You can use it to water the garden or to top up a fountain or waterfall.`,
    },
  ],
} as const;
