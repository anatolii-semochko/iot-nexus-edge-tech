-- The Resource Monitor's panel lays itself out by the width now (iot AGENTS_TO_DO.md 2027-01-02): its card opens at the
-- visible width, not scaled down to the window's height. Only the untouched default.
UPDATE dashboard_cards SET view = 'fit-width' WHERE component_key = 'resourceMonitor.panel' AND view = 'fit-height';
