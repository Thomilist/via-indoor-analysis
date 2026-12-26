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
    import type { DragSelectionRenderData } from "./render-data";


    interface Props {
        data: DragSelectionRenderData;
    }

    let { data = $bindable() }: Props = $props();


    const corner_positions = $derived({
        x: Math.min(data.a.x, data.b.x),
        y: Math.min(data.a.y, data.b.y),
        width: Math.abs(data.b.x - data.a.x),
        height: Math.abs(data.b.y - data.a.y)
    });

    const attributes =
    {
        fill: "blue",
        "fill-opacity": 0.2,
        stroke: "blue",
        "stroke-opacity": 0.5,
    }
</script>


{#if data.a && data.b}
    <rect {...corner_positions} {...attributes}/>
{/if}
