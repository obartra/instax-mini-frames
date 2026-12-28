# Collection worlds

Read [WORLD-BUILD.md](WORLD-BUILD.md) before adding a world or changing an orb, camera, workshop or gallery. It maps the reference implementations, prior regressions, and verification steps. Keep the guide current when behavior changes. Preserve unrelated work and the existing publication settings. Record what you actually measured and flag any untested devices.

When asked to create a collection, start with the kickoff section in WORLD-BUILD.md. Inspect existing decisions, assets and code first. Ask only unresolved creative or product questions. Identify shared implementations, consistent behaviors and local choices before prototyping. Test the physical crossing and one complete making sequence early.

Treat each user correction as a maintenance task for the active guide. Fix the relevant instruction in place, remove conflicting directions and record which worlds it applies to. Preserve local exceptions and open experiments as such. Add a regression check when feasible or a reproducible visual check with an expected result. Check all affected consumers. Keep retired recipes in WORLD-HISTORY.md. Run python check-worlds.py and review the route matrix for relevant changes. Tell the user what was verified and what remains untested.
