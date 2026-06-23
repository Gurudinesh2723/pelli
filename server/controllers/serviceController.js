/**
 * Creates standard controller actions for a service-type resource.
 * @param {object} model - { getAll, getById, getCategories }
 * @param {string} resourceName - e.g. 'caterers', 'decorators'
 */
export function createServiceController(model, resourceName) {
  return {
    list: async (req, res) => {
      try {
        const items = await model.getAll(req.query);
        res.json({ success: true, count: items.length, [resourceName]: items });
      } catch (err) {
        console.error(`${resourceName} fetch error:`, err.message);
        res.status(500).json({ success: false, error: `Failed to fetch ${resourceName}.` });
      }
    },

    getOne: async (req, res) => {
      try {
        const item = await model.getById(req.params.id);
        if (!item) return res.status(404).json({ success: false, error: 'Item not found.' });
        res.json({ success: true, item });
      } catch (err) {
        res.status(500).json({ success: false, error: `Failed to fetch item.` });
      }
    },

    listCategories: async (req, res) => {
      try {
        const categories = await model.getCategories();
        res.json({ success: true, categories });
      } catch (err) {
        res.status(500).json({ success: false, error: 'Failed to fetch categories.' });
      }
    },
  };
}
