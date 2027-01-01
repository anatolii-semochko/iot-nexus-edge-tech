# The demo's remote sites

Two aquariums at sites with systems of their own - a school's biology room and a polar station (both from old books: Lilliput, Captain Hatteras) - for the
Dashboard's "My aquariums" (iot AGENTS_TO_DO.md 2026-12-31). One small container plays both: each speaks the link's
interface (Rasbora `docs/LINK.md`) exactly as another Rasbora does - reports its aquarium, takes the settings and commands
waiting for it, answers what became of them - over a small model instead of devices.

- `sites/<key>.json` - a site: its link (`process` - the Remote System process here, how often it reports, when the
  channel is up), its aquarium: nodes and processes as a real one reports them.
- `site.ts` - the model: the water follows the heater's settings, the flow the pump's, the cartridges and the lamp wear, a
  command does what it does on a real one. The works and the values come from the aquarium package's own code.
- `main.ts` - the link. At its start each site asks for a new key (the service token of this stack) - no secret is kept.

The station's satellite channel is up for a part of every hour: "No connection" and the waiting changes are seen without
doing anything.
