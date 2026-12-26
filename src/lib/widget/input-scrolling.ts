/*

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

 */



import { type EditMode, map_opacity, active_node_height } from "$lib/state";
import { get, type Writable } from "svelte/store";



export function handleNumberScroll(event: WheelEvent, store: Writable<number>, attributes: { min?: number, max?: number, step?: number })
{
    if (event.deltaY === 0)
    {
        return false;
    }

    const step = attributes.step ?? 1;
    const delta = event.deltaY > 0 ? -step : step;

    const previous_value = get(store);
    const value = previous_value + delta;
    const value_clamped_lower = Math.max(value, attributes.min ?? value);
    const value_clamped_upper = Math.min(value_clamped_lower, attributes.max ?? value_clamped_lower);

    if (value_clamped_upper !== previous_value)
    {
        store.set(value_clamped_upper);
        return true;
    }

    return false;
}


export const node_height_input =
{
    min: 1,
    max: 5.5,
    step: 0.5
};


export function handleActiveHeightScroll(event: WheelEvent)
{
    return handleNumberScroll(event, active_node_height, node_height_input);
}


export const map_opacity_input =
{
    min: 0,
    max: 100,
    step: 10
};


export function handleMapOpacityScroll(event: WheelEvent)
{
    return handleNumberScroll(event, map_opacity, map_opacity_input);
}


export function handleModeScroll<M>(event: WheelEvent, store: Writable<M>, modes: M[])
{
    const current_mode_index = modes.indexOf(get(store));
    const new_mode_index = current_mode_index + (event.deltaX < 0 ? -1 : 1);
    const clamped_mode_index = new_mode_index < 0
        ? modes.length - 1
        : (new_mode_index >= modes.length
            ? 0
            : new_mode_index);
    store.set(modes[clamped_mode_index]);
}