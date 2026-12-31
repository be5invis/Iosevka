import type { FeatureAssignment } from "../data-import/grades";

type SizedKeys<T> = { readonly size: number; keys(): Iterable<T> };

/**
 * Render a per-character OpenType feature assignment as a `font-feature-settings` value.
 *
 * Eg:
 *
 * ```
 * { cv01: 2, ss08: 1 }
 * ```
 *
 * gets retured as:
 *
 * ```
 * 'cv01' 2,'ss08' 1
 * ```
 */
export function featureAssignmentToCss(f: FeatureAssignment): string {
	return Object.entries(f)
		.map(([tag, value]) => `'${tag}' ${value}`)
		.join(",");
}

function escapeRegExp(s: string): string {
	return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildHotCharRegex(charSet: SizedKeys<string>): RegExp | null {
	if (!charSet.size) return null;
	const keys = Array.from(charSet.keys()).map(escapeRegExp).join("|");
	// Include precomposed letters and keep combining marks in the same decoration.
	// An ASCII base may only have a variant on its accented form (e.g. ä).
	return new RegExp(`(?:${keys}|(?=\\P{ASCII})\\p{L}|[a-zA-Z](?=\\p{M}))\\p{M}*`, "gu");
}
