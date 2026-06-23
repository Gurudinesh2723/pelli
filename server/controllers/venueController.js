import { getVenues, getVenueById, getVenueLocations } from '../models/Venue.js';

export const listVenues = async (req, res) => {
  try {
    const venues = await getVenues(req.query);
    res.json({ success: true, count: venues.length, venues });
  } catch (err) {
    console.error('Venues fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch venues.' });
  }
};

export const getVenue = async (req, res) => {
  try {
    const venue = await getVenueById(req.params.id);
    if (!venue) return res.status(404).json({ success: false, error: 'Venue not found.' });
    res.json({ success: true, venue });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch venue.' });
  }
};

export const listVenueLocations = async (req, res) => {
  try {
    const locations = await getVenueLocations();
    res.json({ success: true, locations });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch locations.' });
  }
};
