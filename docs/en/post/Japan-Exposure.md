---
date: '2024-10-10T00:14:18+08:00'
id: KLUKCR
---

# Hello Everyone, I'm the Japan Study Tour

By now, I can more or less write something about it.

## Airplanes

Of all the means of transport I know, the most technologically sophisticated is the airplane, followed by the subway. I was lucky enough to experience the subway as a child, but I had never been on a plane - because I really never had the need. Even for longer trips my family would choose the long-distance bus, and I'd never gone abroad to travel, work, or study either.

Before this study tour, I came across [ACI](https://space.bilibili.com/358422) (Air Crash Investigation), a documentary series about air disasters, and that's how I became interested in airplanes.

For this trip to Japan, I first flew to Shanghai and then on to Japan. I went to Changbei Airport, checked my luggage, got my boarding pass, and when it was time to board, up I went.

There really wasn't much of a meal on this leg, just a small red bean bun. I found my seat and sat by the window, which was perfect for looking outside. But I was the only one in that row of three seats, and it really was a little scary.

The plane taxied slowly (?) to the runway, then came to a stop. According to the documentary, this is where they start going through the checklist. Then came an acceleration that felt completely different from taxiing, faster, faster, [rotate](<https://en.wikipedia.org/wiki/Rotation_(aeronautics)>), takeoff. At that moment I felt as if I were on a roller coaster with no tracks, charging upward without end.

Once the new "gravitational acceleration" had settled, it really was hard to notice that the plane was pitched upward without relying on the horizon outside the window or observing carefully. I truly came to understand a little of what spatial disorientation is.

I could indeed feel the pressure in my ears change, but "opening the Eustachian tubes" is something I've known how to do since I was little, so I equalized the pressure with ease - I've heard that, to prevent fatigue caused by the fuselage expanding and contracting and to extend the life of the aircraft, the cabin pressure is kept as low as possible, right down to the critical point where the human body starts to feel something is off.

## Daily Life

### Lodging

### Food

I usually bought drinks at convenience stores or vending machines: water, coffee, cola, barley tea, and so on. But from what I saw, apart from things that are very obviously going to be sweet, most of them are sugar-free or low in sugar. Sugar-free is crap. Low-sugar is crap too.

This time I got to drink [Dr Pepper](https://en.wikipedia.org/wiki/Dr_Pepper), the drink referenced in _Steins;Gate_. The taste is, very, unique. It took a bit of getting used to the first time, but the flavor is seriously addictive, and I rather like it.

Then there's the food. My biggest impression: salty. I tried awkwardly several times to say I wanted less salt, but I used _sukoshi_ ("a little") rather than _sukuname_ ("on the lighter side"); I'd simply never learned conjugation. Other than that, nothing much to say; it was all quite tasty. Just a bit expensive...

Oh right, almond tofu. The taste of almond, weird! But delicious. One time, though, a Japanese person gave me a packet of something green. I thought it was matcha or something, and it turned out to be wasabi. Adding just a tiny bit of it wasn't very spicy, but it genuinely grossed me out.

Wasabi is something I'll never be able to eat in this life. I think it was in high school? A classmate brought a tube of wasabi and I tried a tiny bit. That disgusting taste, like some chemically irritating drug, was nothing like spiciness at all. At the time I thought it was some kind of prank food. Who knew that's what real wasabi tastes like. I'll never forget it.

### Getting Around

Transport in Japan is centered on electric trains (subway? light rail? train?). From Narita Airport, with the _kippu_ (tickets) we'd been handed, we rode to Kinshichō (錦糸町), changing trains along the way.

Compared with China, Japanese trains have lots of advertisements and few places to check station information. They're also noisier in operation than those in China, and not as smooth. You'll see people reading books on the train, though most are still on their phones. Oh, and we'll talk about book formats later.

At first we used paper tickets. Later there was talk of getting everyone [Suica](https://www.jreast.co.jp/suica) cards as a group, but I declined; it's something I could clearly sort out myself. I got a physical Suica card on my own. It works not only for trains but also for vending machines, though I don't quite get why it needs to support that.

## The Project

Here I won't talk about the project itself, but about something else.

### Time Zones

While working on the project, I ran into problems caused by the different time zones of China and Japan. Here I'll note down some information about time zones.

For an introduction to [GMT](https://en.m.wikipedia.org/wiki/Greenwich_Mean_Time) and [UTC](https://en.m.wikipedia.org/wiki/Coordinated_Universal_Time), see the links.

In short, from now on I'll use [ISO 8601](https://en.m.wikipedia.org/wiki/ISO_8601) to represent time whenever possible.

Using [timestamps](https://en.m.wikipedia.org/wiki/Timestamp) is not good:

1. By the standard they represent whole seconds, so precision is low - ISO 8601 supports seconds with decimals
2. In some cases milliseconds and microseconds are used as well; for instance, I once saved a photo whose filename was in milliseconds
3. On 32-bit systems they cause the [year 2038 problem](https://en.m.wikipedia.org/wiki/Year_2038_problem)
4. They aren't human-readable
