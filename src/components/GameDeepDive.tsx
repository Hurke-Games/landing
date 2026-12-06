import React from 'react';
import { ExternalLink, Play, Sparkles, Crosshair, Compass, Shield, Zap, Radio, Map, Activity, Hammer, Landmark, Briefcase, Scale, Swords, Flame, ShoppingBag, Building2, Navigation, Anchor, Gift, Moon, AlarmClock, Info } from 'lucide-react';
import { GameItem } from '../data/games';

interface GameDeepDiveProps {
  games: GameItem[];
  onPlayGame: (game: GameItem) => void;
}

export const GameDeepDive: React.FC<GameDeepDiveProps> = ({
  games,
  onPlayGame,
}) => {
  const insomniaSimulator = games.find((g) => g.id === 'insomnia-simulator');
  const squareEelStapler = games.find((g) => g.id === 'square-eel-stapler');
  const mrMayor2 = games.find((g) => g.id === 'mr-mayor-2');
  const pixelArena = games.find((g) => g.id === 'pixel-arena-mud-and-glory');
  const mrMayor = games.find((g) => g.id === 'mr-mayor');
  const zombieSurvivor = games.find((g) => g.id === 'zombie-survivor');
  const tankWars = games.find((g) => g.id === 'tank-wars');
  const fleetCommand = games.find((g) => g.id === 'fleet-command');
  const galacticClash = games.find((g) => g.id === 'galactic-clash');
  const poopFly = games.find((g) => g.id === 'poop-fly');

  return (
    <section id="game-details" className="border-t border-neutral-800 bg-neutral-950/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>In-Depth Game Breakdown</span>
          </div>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Behind The Code & Gameplay
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
            Detailed breakdown of Hurke Games' featured titles, their mechanics, procedural generation, and control schemas.
          </p>
        </div>

        {/* Featured Breakdowns Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Game 1: Insomnia Simulator */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-indigo-400 font-semibold">01. SLEEP SURVIVAL SIM</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Insomnia Simulator
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Make it through 5 sleepless nights from 11:00 PM to dawn while balancing Exhaustion, Mental Noise, Comfort, and Readiness across branching endings.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Moon className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">4-Meter Sleep Balancing:</strong>
                    Track Exhaustion (E), Noise (M), Comfort (C), and Readiness (S) as you flip pillows [F], rotate duvets [R], count sheep, and watch the Chair.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <AlarmClock className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Bookshelf, Desktop PC & Thought Log:</strong>
                    Read lore-packed books, fall into Shopizon or rabbit holes on your PC, inspect your nightstand clock, and log intrusive thoughts [TAB].
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Night 5 Fever-Dream Bosses:</strong>
                    Survive surreal boss encounters—from highway car-wrecking bat sequences to Dream Kombat showdowns—to protect your paycheck and uncover endings.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Browser & Keyboard / Mouse
              </span>
              {insomniaSimulator && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(insomniaSimulator)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={insomniaSimulator.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 2: Square Eel Stapler */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-fuchsia-400 font-semibold">02. PROCEDURAL 2D ARCADE</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Square Eel Stapler
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Hunt square eels by night harpoon, cast shoreline hooks, staple your haul in the banquet hall, and party into the celebration finale.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
                    <Anchor className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">3 Coastal Territories:</strong>
                    Progress from Sleepy Bait Dock to Sunburn Boardwalk and Sovereign Yacht Club with harpoons, shoreline hooks, and beach nets [N].
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
                    <Gift className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Banquet Stapling & Mystery Chests:</strong>
                    Deliver hauls to the dining hall for upgrades, collect diamonds and dice, and pull 10-tier Mystery Chests between hunts.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Dog Alerts & Celebration Finale:</strong>
                    Brace for sudden turn-based Dog battle interruptions and unlock the nonstop confetti celebration ceremony.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Keyboard / Mouse & On-Screen Touch
              </span>
              {squareEelStapler && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(squareEelStapler)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={squareEelStapler.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 3: Mr. Mayor 2.0 */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-sky-400 font-semibold">03. STREET & CITY BUILDER 2.0</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Mr. Mayor 2.0
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Explore the city on foot in side-scrolling view as Mayor Charles, turn 90° corners across avenues, enter buildings, and jump into the 2D city planning map.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Navigation className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">360° Grid Street Exploration:</strong>
                    Walk sidewalks with [A / D], cross at crosswalks with [W / S], and rotate 90° onto cross streets with [Q / R] while tracking your live top-down minimap.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Building2 className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">City Hall & Commercial Properties:</strong>
                    Step inside City Hall, bakeries, and grocery stores with [E] to manage treasury funds, inspect lots, or run Business Man property upgrades.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Hammer className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Holographic Build Dock & Lighting:</strong>
                    Quick-build street lots with the dock hammer, open the isometric city planner, switch day/night lighting, or toggle Moonwalk Mode.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-amber-100/90 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5">
                  <Info className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block font-medium">Loading & WIP Note:</strong>
                    It&apos;s a bit big for the browser and may take a moment to load—hit F5 if it stalls (it works, I swear!). Police Chief mode is also still particularly in progress.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Keyboard & Mouse / Mobile Web
              </span>
              {mrMayor2 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(mrMayor2)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={mrMayor2.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 4: Pixel Arena: Mud & Glory */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-orange-400 font-semibold">04. ARENA FIGHTER RPG</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Pixel Arena: Mud & Glory
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Step past the Wooden Gates of Glory in a pixel-art turn-based gladiator RPG built for both PC keyboard hotkeys and Android touch controls.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    <Swords className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">3 Races & 6 Gladiator Classes:</strong>
                    Roll Human, Orc, or Dark Elf fighters across Rogue, Archer, Mage, Druid, Warrior, and Barbarian builds with distinct passives and specials.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Turn-Based Mud Pit & Gear Shop:</strong>
                    Combine armor-piercing volleys, Shield Bash stuns, Arcane Focus spells, or Druid beast summons, then resupply at Honest Barnaby&apos;s wagon.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    <Flame className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Persistent Warrior Spirit Upgrades:</strong>
                    Earn Warrior Spirit across runs to unlock permanent arena upgrades alongside customizable key bindings and save slots.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                PC Keyboard & Android Touch Ready
              </span>
              {pixelArena && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(pixelArena)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={pixelArena.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 5: Mr. Mayor */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-amber-300 font-semibold">05. POLITICAL CITY POWER SIM</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Mr. Mayor
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Step into the contested arena of urban power in New Veridia. Navigate 5-year general election cycles, municipal zoning authority, public grievances, and civic faction politics.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    <Scale className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">5-Year Election Cycle & Mandate:</strong>
                    Monitor public grievances, address municipal crises, balance budget deficits, and campaign every 5 years to keep executive mandate.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    <Landmark className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Municipal Zoning & Infrastructure:</strong>
                    Exercise executive zoning powers across commercial and industrial sectors while commissioning emergency police and fire services.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    <Briefcase className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Multi-Role Civic Paths:</strong>
                    Take the oath in City Hall as Mayor or build a commercial empire as Business Man, with Police Chief and Investigative Journalist roles incoming.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Browser & Tablets / Mobile Web
              </span>
              {mrMayor && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(mrMayor)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={mrMayor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 6: Zombie Survivor */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-red-400 font-semibold">06. TACTICAL SURVIVAL SIM</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Zombie Survivor
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                An intense top-down apocalypse survival simulation set in Knox County. Fortify safehouses, manage calorie & hydration meters, and survive dynamic horde migrations.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-500/10 text-red-400 border border-red-500/20">
                    <Hammer className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Safehouse Barricades & Workbenches:</strong>
                    Craft barricades, chests, and equipment rigs to reinforce your perimeter against nightfall horde incursions.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-500/10 text-red-400 border border-red-500/20">
                    <Activity className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Calorie & Hydration Survival Loop:</strong>
                    Monitor vital food [U] and water [Y] reserves, scavenging suburban kitchens while avoiding infected danger zones.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-500/10 text-red-400 border border-red-500/20">
                    <Radio className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Overseer AI & God-View Telemetry:</strong>
                    Satellite surveillance feed tracks regional weather, municipal grid states, and daylight vs. night horde activity phases.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Keyboard & Mouse / Mobile Web
              </span>
              {zombieSurvivor && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(zombieSurvivor)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={zombieSurvivor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 7: Tank Wars */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-emerald-400 font-semibold">07. 32-BIT TURN-BASED TACTICS</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Tank Wars: Advance Grid
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                A 32-bit GBA style turn-based tactical strategy game. Maneuver armor battalions across hex grids, capture cities for production, and wage supply-line warfare.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Shield className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Supply Lines & City Conquest:</strong>
                    Occupy neutral towns and headquarters to extract industrial production and keep armor garrisons supplied and combat-ready.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Map className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Tactical Radar & Topography:</strong>
                    Navigate natural chokepoints and water barriers with an active 35x35 tactical radar overview monitoring enemy movements.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Crosshair className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Custom Scenario Workshop:</strong>
                    Create customized battlefields, adjust commander doctrines, and test tactical strategies against reactive AI commanders.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Mouse / Keys & Mobile Touch
              </span>
              {tankWars && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(tankWars)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={tankWars.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 8: Fleet Command */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-cyan-400 font-semibold">08. TACTICAL REAL-TIME RTS</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Fleet Command
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                Minimalist 2D real-time space conquest with procedural planetary sectors, continuous fleet routing, and adaptive AI commanders.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Radio className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Aegis Prime & Cruisers:</strong>
                    Fortify orbital hubs, automate cruiser production, and direct continuous offensive vectors across the star cluster.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Shield className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Mining Fleets & Swarms:</strong>
                    Harvest celestial ore to power Heavy Cruiser foundries and deploy extended-reach orbital defense swarms.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Compass className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">50 Campaign Sectors:</strong>
                    Advance through 50 procedural sectors with variable simulation speeds (1x-8x) against hostile AI warlords.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop & Mobile Touch
              </span>
              {fleetCommand && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(fleetCommand)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={fleetCommand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 9: Galactic Clash */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-amber-400 font-semibold">09. 4X TACTICAL SPACE</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Galactic Clash
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                A real-time top-down tactical space conquest game combining randomized stellar cartography and reactive AI factions.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Shield className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Planetary Infrastructure:</strong>
                    Colonize resource-rich planets, upgrade starbases, and install perimeter orbital defense platforms.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Compass className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Starmap Cartography:</strong>
                    Procedural galaxy generation with varied celestial bodies, nebulae hazards, and hyperlane chokepoints.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Crosshair className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Fleet Coordination:</strong>
                    Dispatch strike wings, scout fleets, and dreadnoughts in real-time skirmishes.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop Mouse / Keys
              </span>
              {galacticClash && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(galacticClash)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={galacticClash.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Game 10: Poop Fly */}
          <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                <span className="text-amber-400 font-semibold">10. SIDE-SCROLLING SURVIVAL</span>
                <span>GITHUB PAGES</span>
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-white">
                Poop Fly
              </h3>
              
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                A procedurally generated 2D side-scrolling arcade reflex game. Command a nimble housefly dodging aerial danger zones.
              </p>

              {/* Core Mechanics List */}
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Stamina & Food Loop:</strong>
                    Energy drains in flight. Devour food morsels to stay alive and fuel your tactical drop gauge.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Crosshair className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Precision Bombing:</strong>
                    Time your altitude and drop poop bombs right onto pursuers to score bonus points.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-neutral-300">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Compass className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Procedural Scaling:</strong>
                    Dynamic obstacle hazards, speed tiers, and power-up spawn rates scale with survival time.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col gap-3">
              <span className="font-mono text-xs text-neutral-400">
                Desktop & Mobile Touch
              </span>
              {poopFly && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onPlayGame(poopFly)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <Play className="h-3 w-3 text-amber-400 fill-current" />
                    <span>Play</span>
                  </button>
                  <a
                    href={poopFly.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
