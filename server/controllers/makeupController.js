import { getMakeupArtists, getMakeupArtistById, getMakeupSpecialties, getMakeupLocations } from '../models/MakeupArtist.js';

export const listMakeupArtists = async (req, res) => {
  try {
    const artists = await getMakeupArtists(req.query);
    res.json({ success: true, count: artists.length, makeupArtists: artists });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch makeup artists.' });
  }
};

export const getMakeupArtist = async (req, res) => {
  try {
    const artist = await getMakeupArtistById(req.params.id);
    if (!artist) return res.status(404).json({ success: false, error: 'Artist not found.' });
    res.json({ success: true, makeupArtist: artist });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch artist.' });
  }
};

export const listMakeupFilters = async (req, res) => {
  try {
    const specialties = await getMakeupSpecialties();
    const locations = await getMakeupLocations();
    res.json({ success: true, specialties, locations });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch filters.' });
  }
};
