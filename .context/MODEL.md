# Astra Core 3D model

## Included in Phase 00

| Item | Location |
| --- | --- |
| Binary glTF 2.0 model | `public/models/astra-core.glb` |
| Deterministic mesh generator | `tools/make-core.py` |
| Still rendered from the loaded model | `public/art/astra-core.webp` |
| Viewer and lazy engine import | `src/features/skills/CorePreview.tsx`, `src/features/skills/createViewer.ts` |
| Normal visitor entry / task preview | `/#skills` / `/#review/P00-02` |

The original asset has three meshes: a chamfered lavender shell, an illuminated inner octahedron and a tilted alloy collar. The binary includes its geometry and materials. It can also be imported into Blender or another glTF editor.

The viewer loads the local GLB with Three.js GLTFLoader, uses local studio lighting and OrbitControls, caps pixel density at 1.5, and draws when the camera or viewport changes. Drag to orbit or use the rotate-left, rotate-right and reset buttons. It disposes of controls, geometries, materials, the environment and renderer on exit.

Small screens and system reduced motion begin with the still. The visitor can deliberately choose **View in 3D**. GPU initialization or asset loading errors keep the still visible and offer retry. Motion-sensitive visitors can view the entire portfolio without activating 3D.

## Editing the model

Edit the meshes in Blender and export a self-contained GLB to the same path, or regenerate the supplied design from the project root.

```sh
python3 tools/make-core.py
```

Python is only needed to regenerate this mesh. The web app runs using Node for development and plain static files after building. If replacing the GLB, update the poster and alt text to match. The starter loader expects standard geometry and materials, with embedded buffers and no external textures or mesh-compression decoders.

P03-01 adds selectable technology satellites and an equivalent HTML list around this core. P02-01 owns the separate About Me sculpture. Keep those later tasks independent.

## Skills orbit (P03-01)

Skills passes its technologies from `src/content/skills.ts` to the same viewer. In orbit mode the camera stands farther back and lower, and three flat rings (radii 2.4, 4.4 and 5.6, clear of the core's collar) surround the unchanged Astra Core. Each technology is a sprite tile drawn on a canvas with its `icon` glyph, at a constant on-screen size like the Figma tiles. Tiles spread around the front of the rings and leave the area behind the core empty. A click that does not drag selects a tile. Tiles outside the chosen category are dimmed and ignore the pointer. The view still renders only on change; the tiles move only when the visitor orbits the camera.

The category chips, the grouped HTML list and the tiles share one selection and one detail line, so the still image, reduced motion and failed WebGL all keep the full list.

## About Me sculpture (P02-01)

`public/models/profile-sculpture.glb` is an original five-band lavender ribbon from `tools/make-sculpture.py` (`python3 tools/make-sculpture.py`). `public/art/profile-sculpture.webp` is its still, rendered from the loaded model. About Me shows it through the same `CorePreview` viewer with its own model, still and alt text, so the still-first rules above apply unchanged. Regenerate the still whenever the mesh changes.
