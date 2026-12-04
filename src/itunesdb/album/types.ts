import type { ItdbDataObject } from '../track/types.js';

/**
 * An album record parsed from `mhia`.
 */
export interface ItdbAlbum {
  albumId: number;
  dbid: bigint;
  /**
   * Album kind at mhia +0x1C. Apple writes 2 (kAlbumKind_Other) for music;
   * 0 makes AMPDevicesAgent reject the whole database (error 9038).
   */
  kind?: number;
  /** dbid of a track on this album, at mhia +0x20 (Apple: the first track). */
  trackDbid?: bigint;
  albumName?: string;
  artistName?: string;
  dataObjects: ItdbDataObject[];
  rawHeader: Uint8Array;
}
