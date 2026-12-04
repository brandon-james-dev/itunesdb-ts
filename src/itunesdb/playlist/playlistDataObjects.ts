import type { ItdbDataObject } from '../track/types.js';

/**
 * Build the type-100 MHOD Apple writes on every playlist.
 *
 * Verified byte-level against an Apple-written classic database: a 648-byte
 * mhod whose 624-byte body is zero apart from a flag at 0x12 and the value 5
 * at 0x14. Apple's parser rejects a playlist that lacks it, which is what made
 * Finder and Apple Music report the device as unreadable.
 *
 * @example
 * ```ts
 * playlist.dataObjects = [playlistSettingsMhod(), playlistOrderMhod()];
 * ```
 */
export function playlistSettingsMhod(): ItdbDataObject {
  const body = new Uint8Array(624);
  body[0x12] = 1;
  body[0x14] = 5;
  return { type: 100, rawBody: body };
}

/**
 * Build the type-102 MHOD Apple writes on every playlist.
 *
 * A 356-byte mhod whose 332-byte body carries 1 at 0x00 and 0x08, 4 at 0x4c
 * and 0x78 at 0x8c, matching Apple's bytes exactly.
 */
export function playlistOrderMhod(): ItdbDataObject {
  const body = new Uint8Array(332);
  body[0x00] = 1;
  body[0x08] = 1;
  body[0x4c] = 4;
  body[0x8c] = 0x78;
  return { type: 102, rawBody: body };
}

/**
 * The two data objects every new playlist needs to satisfy Apple's parser.
 *
 * @example
 * ```ts
 * dataObjects: defaultPlaylistDataObjects(),
 * ```
 */
export function defaultPlaylistDataObjects(): ItdbDataObject[] {
  return [playlistSettingsMhod(), playlistOrderMhod()];
}
