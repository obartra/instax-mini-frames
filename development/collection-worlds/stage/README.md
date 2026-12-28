# Orbital Diner • camera and geometry handoff

Open Orbital.blend at frame 1 for the approach or 61 for the gallery. The browser uses Three.js for the interactive machine. Its Blender counterpart is a registration reference. Architecture is the only collection included in the depth exports. The counter, coffee, lights on the table, machine, cards and characters stay live.

## Chisel pilot

Use camera-60.json and depth-60.exr for the first still. Use the EXR as depth.depthAsset. Each EXR has one linear float channel, in metres along the optical axis, with zero for the open window. All six 1280 × 720 pinhole views have square pixels and a centred principal point. Camera extrinsics are RUB, quaternion xyzw. The browser adjusts the crop and lens shift responsively after reconstruction.

Suggested prompt

Photograph of an empty 1964 orbital dining lounge, shot on fine-grain 35mm film. Deep oxblood pleated vinyl banquette, warm brushed nickel window surrounds, amber practical lighting, visible stitching, hand-polished curved brass trim, subtle fingerprints in glancing light. Preserve the open panorama window and blue rim illumination. Black space beyond the opening. Unoccupied central floor and foreground. Keep the exact wall positions and upholstery rhythm. No characters, words, signage, foreground furniture, appliances or jukebox.

Inspect the pilot before continuing. Use the approved result as visual context for 54, 45, 30, 15 and 0, keeping the corresponding original depth and camera for each. Review the window edge, lighting and pleat spacing before building the splat. Generate further angles if the ribs break up in motion. Mask the exterior if needed. Keep the Earth layer separate.

## Registration

Camera indices in track.json are zero-based. Multiply the Y-up GLB coordinates by 0.16 for metres. Convert a metre-based world back to browser units with scale 6.25. Preserve the origin at the cabinet centre. Check for any additional normalization on export. Table height is −0.2784 metres. Match the window corners across views before swapping the architecture. Keep the live counter mesh, depth occluders and all interaction nodes.
