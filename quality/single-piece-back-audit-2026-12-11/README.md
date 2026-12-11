# One-piece back export audit

Three legacy Space Age universal downloads (Lenticular Panel, Offset Terrace and Reeded Capsule) contained collapsed facets introduced by binary STL float32 conversion. Their Back STL members now preserve every source 3MF triangle coordinate exactly using ASCII STL. Each actual exported back has one connected watertight surface, consistent winding, positive volume and no degenerate facets. Independent readback confirms every other ZIP payload is byte-identical.

The collection ZIP contains those same corrections. Native 3MFs and visible fronts are unchanged. Six earlier Space Age designs remain explicitly front-only; this repair does not add matching backs to them.

This is export geometry qualification; printer paths and physical fit are separate. Other collection findings remain in the workspace audit and are not silently marked resolved by this change.
