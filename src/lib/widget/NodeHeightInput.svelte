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
    import { node_height, lang, filter_by_height, edit_mode, map_graph } from "$lib/state";
    import { clamp } from "$lib/utils/misc";


    const min = 1;
    const max = 5.5;
    const step = 0.5;


    function handleActiveHeightScroll(event: WheelEvent)
    {
        const delta = event.deltaY > 0 ? -step : step;
        $node_height = clamp($node_height + delta, min, max);
    }

    function applyHeightToSelected(event: Event)
    {
        $map_graph.nodes
            .filter(node => node.visible && node.selected)
            .forEach(node => { node.z = $node_height; });
    }
</script>



<style>
    @import "$lib/style/single-labeled-input.css";
    @import "$lib/style/height-controls.css";
</style>


<fieldset>
    <legend>{({DA: "Højde", EN: "Height"}[$lang])}</legend>

    <label class="single-labeled-input inline">
        {({DA: "Aktiv højde:", EN: "Active height"}[$lang])}

        <input type="number" {min} {max} {step} bind:value={$node_height} onwheel={handleActiveHeightScroll}/>
    </label>

    <label>
        <input type="checkbox" bind:checked={$filter_by_height}>
        {({DA: "Filtrér visning efter højde", EN: "Filter view by height"}[$lang])}
    </label>

    {#if $edit_mode === "Nodes" || $edit_mode === "Connections"}
        <button onclick={applyHeightToSelected}>
            {({DA: "Anvend højde på valgte punkter", EN: "Apply height to selected points"}[$lang])}
        </button>
    {/if}
</fieldset>
