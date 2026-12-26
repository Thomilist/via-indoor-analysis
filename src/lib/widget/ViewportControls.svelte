<!--

via-indoor-analysis: Route choice analysis tool for indoor sprint 
orienteering at VIA University College Horsens.
Copyright (C) 2024 Thomas Emil Jensen

via-indoor-analysis is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

via-indoor-analysis is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with via-indoor-analysis. If not, see <https://www.gnu.org/licenses/>.

-->



<script lang="ts">
    import { iof_print } from "$lib/render/iof";
    import PanDirectionSymbol from "$lib/render/symbol/PanDirectionSymbol.svelte";
    import { lang, map_opacity, mode, viewbox } from "$lib/state";
    import { clamp } from "$lib/utils/misc";
    import { type PanDirection, type ZoomDirection, fitViewToCurrentLeg, fitViewToMap } from "$lib/viewbox";


    function reset()
    {
        fitViewToMap();
    }


    function fit()
    {
        switch ($mode)
        {
            case "View":
            {
                fitViewToCurrentLeg(2 * iof_print.control_radius);
                break;
            }
            case "Edit": break;
        }
    }


    const pan_directions: PanDirection[] = ["left", "right", "up", "down"];
    const zoom_directions: { value: ZoomDirection, label: string }[] =
    [
        { value: "in", label: "+"},
        { value: "out", label: "-"}
    ];

    const map_opacity_input =
    {
        min: 0,
        max: 100,
        step: 10
    };

    function handleMapOpacityScroll(event: WheelEvent)
    {
        const delta = event.deltaY > 0 ? -map_opacity_input.step : map_opacity_input.step;
        $map_opacity = clamp($map_opacity + delta, map_opacity_input.min, map_opacity_input.max);
    }
</script>



<style>
    @import "$lib/style/viewport-controls.css";
</style>



<div class="viewport-controls">
    <div class="viewport-pan-controls">
        {#each pan_directions as direction}
            <label class="viewport-pan-{direction}">
                <button class="viewport-pan-button" title="Pan {direction}" onclick={() => $viewbox.pan1D(direction)}></button>
                <PanDirectionSymbol {direction} size={40}/>
            </label>
        {/each}
    </div>

    <div class="viewport-zoom-controls">
        {#each zoom_directions as direction}
            <button class="viewport-zoom-button {direction.value}" onclick={() => $viewbox.zoom(direction.value)}>{direction.label}</button>
        {/each}
    </div>

    <div class="viewport-opacity-controls" onwheel={handleMapOpacityScroll}>
        <label class="map-opacity" for="map-opacity-range map-opacity-number">
            {({DA: "Kortopacitet:", EN: "Map opacity:"}[$lang])}
        </label>
        <input type="range" name="map-opacity-range" min={map_opacity_input.min} max={map_opacity_input.max} bind:value={$map_opacity}>
        <input type="number" name="map-opacity-number" min={map_opacity_input.min} max={map_opacity_input.max} bind:value={$map_opacity}>
    </div>

    <div class="viewport-fit-controls">
        <button class="viewport-fit" onclick={fit}>{({DA: "Tilpas visning", EN: "Fit view"}[$lang])}</button>
        <button class="viewport-reset" onclick={reset}>{({DA: "Nulstil visning", EN: "Reset view"}[$lang])}</button>
    </div>
</div>
