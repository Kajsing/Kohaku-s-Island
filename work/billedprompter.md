# The six backgrounds of Kohaku’s Island

The artwork was generated with ImageGen, starting with the island in daylight. That painting served as a reference for the other lighting conditions and the wider view. The final PNGs are embedded in `Kohakus-Island.html`. In the Windows ZIP, run `node extract.cjs` from this folder to restore the files at the paths below. The dimensions are those of the actual source images. The original prompts are reproduced verbatim, including requests for other resolutions.

The JavaScript in `src` draws and animates Kohaku, Kani, Sumi, the gull and their props. It adds waves, blossoms, weather and light over the paintings. The *Summer Festival* panorama was captured from the running animation at 5120 × 1440.

## Daylight · text prompt

`assets/day.png` · 1672 × 941

~~~text
Use case: illustration-story. Asset: original 2D hand painted background plate for a cozy Japanese animated cartoon screensaver. Generate a sumptuous widescreen 16:9 LANDSCAPE illustration 2048x1152. The setting is a tiny deserted tropical sandbar surrounded by a magical turquoise lagoon, a single gorgeous windswept pink sakura tree growing on its far left, with a tiny vermilion seaside Shinto shrine beneath the tree on the left. No humans, no animals, no characters whatsoever. 
Very important composition: fixed straight-on theatre stage, horizon line at 49 percent of canvas height, camera looking slightly down on sand. A complete oval low flat island of warm almost-white golden soft sand, going from 10% to 90% canvas width, sand surface starting at y=61% and ending at y=86% with the front shore gently curving down in the center. Show foreground crystalline sea below island across the entire bottom. Leave a broad CLEAR flat bright sandy stage across the full CENTER AND RIGHT, particularly from x 34% through x 81% width, for animation to go there later. Put all focal objects on the left third. At left only a striking graceful curved old cherry tree rises from mossy sea rocks behind a very small traditional vermilion Shinto shrine with ornate swooping dark blue tiled roof, sacred straw rope, white zigzag paper streamers. One small red paper lantern. The canopy of puffy pink cherry blossoms rustles up and left, reaching into the top left corner, a few scattered petals on the sand. Just a few tufts of ornamental grasses, shells and tiny tropical flowers near the rocks; two small smooth rocks at very far right tip. 
The background center & right is spacious negative space, a breathtaking clear cerulean gradient sky and sculptural billowy sunlit warm white cumulus clouds on the edges, distant layered soft blue-green steep volcanic islands in mist far far away along horizon at far right, a minuscule red torii gate silhouette on a faraway sea rock. Sparkling shallow cyan water with glimpses of turquoise reef and beautiful subtle wavelets. Sun is offscreen at upper left, early summer day. Gorgeous magical atmospheric perspective. Hand-crafted anime background art, sharp elegant calligraphic shapes, stylized natural paint textures, sophisticated vibrant colors and warm light, exquisite art direction, like a feature animation production background, clean readable values and visual hierarchy. No paths, chairs, large foreground elements, boats, text, letters, logos, UI, borders, overlays, people, animals, creatures. Full bleed illustration.
~~~

## Sunset · based on day.png

`assets/sunset.png` · 1672 × 941

~~~text
Use case: lighting-weather. Image 1 is the edit target. Make an EXACT same registration sunset LIGHT pass of this cartoon background painting for a smooth crossfade from day to sunset. Keep absolutely every shape and object, tree, shrine, rocks, shoreline, islands and cloud contours in precisely the same pixel positions and scale. Do not pan or zoom or crop. Change ONLY light and time. A magical saturated gorgeous glowing apricot golden hour sunset with the round pale yellow disc of the setting sun low above the horizon at x=60%, y=41%. The sky is peach, coral and honey near the horizon grading through soft rose pink at middle to deep periwinkle indigo-blue at the top. Glorious warm coral and cotton candy pink sunlit cloud edges. Soft glowing golden light on the sea in a trail directly below the sun, luminous teal in the foreground water. Pale peach sand with violet shadows, golden rim lighting, glowing pink sakura canopy and lantern in front of shrine starting to glow. Luminous, very beautiful anime feature-film sunset. No new objects, no characters, no text. Preserve aspect ratio.
~~~

## Night · based on day.png

`assets/night.png` · 1672 × 941

~~~text
Use case: lighting-weather. Image 1 is the edit target. Make an EXACT same registration NIGHT LIGHT pass of this cartoon background painting for a smooth crossfade from day to night. Keep absolutely every shape and object, tree, shrine, rocks, shoreline, islands and cloud contours in precisely the same pixel positions and scale. Do not pan or zoom or crop. Change ONLY light and time. Exquisite luminous midnight magic. A deep rich ultramarine and purple-indigo gradient summer night sky full of tiny stars with a small luminous ivory full moon with very subtle pale halo high in the upper right sky at (x=72%,y=20%), blue and lavender-silver cloud edges, moonlight ribbon of pale turquoise on the dark blue water. Faint bioluminescence along the shore. Deep velvety violet dark sand shadows but maintain readability of all details and shapes, the empty sand stage is softly lit by moonlight. Warm candlelight warmly glowing from the SAME red lantern beside the shrine on the left and from within the shrine. Cherry blossoms lit in mauve/lavender pink. No new objects, no characters, no text. Preserve aspect ratio.
~~~

## Panorama · based on day.png

`assets/pano.png` · 2172 × 724

~~~text
Use case: illustration-story. Image 1 is the reference artwork for our animated screensaver; create the same scene now expanded HORIZONTALLY into a very very wide seamless ULTRAWIDE PANORAMA with a 3:1 aspect ratio. Output landscape 3072x1024 (three times as wide as tall). Keep the same perspective and art style. This will play on an ultra-wide monitor. Extend the environment left and right around the existing island. It is crucial that the island remains SMALL, sitting isolated in the center against an immense sea, about HALF THE WIDTH of this extremely wide panorama. Leave the leftmost 24% and rightmost 24% as entirely beautiful open tropical turquoise ocean and sky; lavish reef with caustics in bottom left and bottom right, beautiful soaring sunlit clouds towards the edges, distant layered tropical blue islands, a tiny red torii gate silhouette. No framing plants or extra objects.
In the center: the single magnificent pink cherry blossom tree (now fully visible) and tiny crimson shrine with a red lantern at its base are at about x=32% of this new long panorama, same placement on the island as before. Keep flat empty pale sand stage for the characters that will be added to the middle later. Clear sky behind the center. The island occupies the horizontal span x=23% to x=77%, and the sand lies at y=60% to 82%. Keep the horizon at y=49% as in the reference image. Beautiful clear turquoise sea below the island. Infinite skies. Same Japanese anime feature film hand-painted background art, saturated rich fine details, crisp sunlight and luminous color. Do not copy the whole island more than once. NO text, NO people, NO animals, NO characters. Extra wide 3:1 panorama!
~~~

## Panorama at sunset · based on pano.png

`assets/pano-sunset.png` · 2172 × 724

~~~text
Use case: lighting-weather. Image 1 is the edit target. Make an EXACT same registration sunset LIGHT pass of this cartoon background painting for a smooth crossfade from day to sunset. Keep absolutely every shape and object, tree, shrine, rocks, shoreline, islands and cloud contours in precisely the same pixel positions and scale. Do not pan or zoom or crop. Keep the 3:1 aspect ratio. Change ONLY light and time. A magical saturated gorgeous glowing apricot golden hour sunset with the round pale yellow disc of the setting sun low above the horizon at x=55%, y=41%. The sky is peach, coral and honey near the horizon grading through soft rose pink at middle to deep periwinkle indigo-blue at the top. Glorious warm coral and cotton candy pink sunlit cloud edges. Soft glowing golden light on the sea in a trail directly below the sun, luminous teal in the foreground water. Pale peach sand with violet shadows, golden rim lighting, glowing pink sakura canopy and lantern in front of shrine starting to glow. Luminous, very beautiful anime feature-film sunset. No new objects, no characters, no text. Preserve aspect ratio.
~~~

## Panorama at night · based on pano.png

`assets/pano-night.png` · 2172 × 724

~~~text
Use case: lighting-weather. Image 1 is the edit target. Make an EXACT same registration NIGHT LIGHT pass of this cartoon background painting for a smooth crossfade from day to night. Keep absolutely every shape and object, tree, shrine, rocks, shoreline, islands and cloud contours in precisely the same pixel positions and scale. Do not pan or zoom or crop. Keep the 3:1 aspect ratio. Change ONLY light and time. Exquisite luminous midnight magic. A deep rich ultramarine and purple-indigo gradient summer night sky full of tiny stars with a small luminous ivory full moon with very subtle pale halo high in the upper right sky at (x=63%,y=24%), blue and lavender-silver cloud edges, moonlight ribbon of pale turquoise on the dark blue water. Faint bioluminescence along the shore. Deep velvety violet dark sand shadows but maintain readability of all details and shapes, the empty sand stage is softly lit by moonlight. Warm candlelight warmly glowing from the SAME red lantern beside the shrine on the left and from within the shrine. Cherry blossoms lit in mauve/lavender pink. No new objects, no characters, no text. Preserve aspect ratio.
~~~
