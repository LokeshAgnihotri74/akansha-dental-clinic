const { query, getIsDbConnected } = require('../config/db');
const { getStore, saveStore } = require('../database/store');
const { success, error } = require('../utils/responseHelper');

const SERVICE_IMAGE_BY_ID = {
  100: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
  1: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
  2: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
  3: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800',
  4: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
  5: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800',
  6: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
  7: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800',
  8: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
  9: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800',
  10: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
  11: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=800',
  12: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800'
};

const resolveServiceImage = (s) => {
  const existing = s.imageUrl || s.image_url;
  if (existing && String(existing).trim()) return existing;

  const n = (s.name || '').toLowerCase();
  if (n.includes('checkup') || n.includes('consultation')) return SERVICE_IMAGE_BY_ID[100];
  if (n.includes('implant')) return SERVICE_IMAGE_BY_ID[1];
  if (n.includes('root canal') || n.includes('endodontic')) return SERVICE_IMAGE_BY_ID[2];
  if (n.includes('aligner') || n.includes('brace') || n.includes('orthodontic')) return SERVICE_IMAGE_BY_ID[3];
  if (n.includes('cleaning') || n.includes('scaling')) return SERVICE_IMAGE_BY_ID[4];
  if (n.includes('filling') || n.includes('composite')) return SERVICE_IMAGE_BY_ID[5];
  if (n.includes('wisdom') || n.includes('extraction') || n.includes('removal')) return SERVICE_IMAGE_BY_ID[6];
  if (n.includes('rehab') || n.includes('laser')) return SERVICE_IMAGE_BY_ID[7];
  if (n.includes('whitening') || n.includes('bleaching') || n.includes('cosmetic')) return SERVICE_IMAGE_BY_ID[8];
  if (n.includes('crown') || n.includes('bridge') || n.includes('zirconia')) return SERVICE_IMAGE_BY_ID[9];
  if (n.includes('pediatric') || n.includes('child')) return SERVICE_IMAGE_BY_ID[10];
  if (n.includes('veneer') || n.includes('smile')) return SERVICE_IMAGE_BY_ID[11];
  if (n.includes('scan') || n.includes('3d')) return SERVICE_IMAGE_BY_ID[12];

  return SERVICE_IMAGE_BY_ID[s.id] || SERVICE_IMAGE_BY_ID[100];
};

const normalizeService = (s) => {
  const img = resolveServiceImage(s);
  return {
    id: s.id,
    name: s.name,
    category: s.category || 'General Dentistry',
    price: s.price !== undefined ? s.price : (s.base_price || 399),
    base_price: s.base_price !== undefined ? s.base_price : (s.price || 399),
    durationMinutes: s.durationMinutes || s.duration_minutes || 30,
    duration_minutes: s.duration_minutes || s.durationMinutes || 30,
    description: s.description || '',
    imageUrl: img,
    image_url: img,
    active: s.active !== undefined ? Boolean(s.active) : (s.is_active !== undefined ? Boolean(s.is_active) : true),
    is_active: s.is_active !== undefined ? Boolean(s.is_active) : (s.active !== undefined ? Boolean(s.active) : true)
  };
};

const getServices = async (req, res, next) => {
  try {
    const activeOnly = req.query.activeOnly !== 'false';

    // 1. Authoritative MySQL Read
    if (getIsDbConnected()) {
      try {
        const whereClause = activeOnly ? 'WHERE is_active = TRUE' : '';
        const rows = await query(`SELECT * FROM services ${whereClause} ORDER BY id ASC`);
        const list = (rows || []).map(normalizeService);
        return success(res, list, 'Dental services catalog retrieved from MySQL database.');
      } catch (dbErr) {
        console.warn('MySQL getServices error:', dbErr.message);
      }
    }

    // 2. Local memory fallback
    const store = getStore();
    let list = (store.services || []).map(normalizeService);

    if (activeOnly) {
      list = list.filter(s => s.active);
    }

    return success(res, list, 'Dental services catalog retrieved.');
  } catch (err) {
    next(err);
  }
};

const getServiceById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    // 1. Authoritative MySQL Read
    if (getIsDbConnected()) {
      try {
        const rows = await query('SELECT * FROM services WHERE id = ? LIMIT 1', [id]);
        if (!rows || rows.length === 0) return error(res, `Service #${id} not found`, 404);
        return success(res, normalizeService(rows[0]), 'Treatment details retrieved from MySQL database.');
      } catch (dbErr) {
        console.warn('MySQL getServiceById error:', dbErr.message);
      }
    }

    // 2. Local memory fallback
    const store = getStore();
    const service = store.services.find(s => s.id === id);
    if (!service) return error(res, `Service #${id} not found`, 404);
    return success(res, normalizeService(service), 'Treatment details retrieved.');
  } catch (err) {
    next(err);
  }
};

const createService = async (req, res, next) => {
  try {
    const { name, category, price, base_price, durationMinutes, duration_minutes, description, imageUrl, image_url } = req.body;
    if (!name) return error(res, 'Service name is required', 400);

    const finalPrice = parseFloat(price !== undefined ? price : (base_price || 399));
    const finalDuration = parseInt(durationMinutes !== undefined ? durationMinutes : (duration_minutes || 30), 10);
    const finalCat = category || 'General Dentistry';
    const finalImg = resolveServiceImage({ name, imageUrl, image_url });

    // 1. Authoritative MySQL Insert
    if (getIsDbConnected()) {
      try {
        const result = await query(
          'INSERT INTO services (name, category, base_price, duration_minutes, description, image_url, is_active) VALUES (?, ?, ?, ?, ?, ?, TRUE)',
          [name, finalCat, finalPrice, finalDuration, description || '', finalImg]
        );
        const rows = await query('SELECT * FROM services WHERE id = ?', [result.insertId]);
        return success(res, normalizeService(rows[0]), 'Treatment added to MySQL catalog.', 201);
      } catch (dbErr) {
        console.warn('MySQL createService error:', dbErr.message);
      }
    }

    // 2. Local memory fallback
    const store = getStore();
    const newId = store.services.length > 0 ? Math.max(...store.services.map(s => s.id)) + 1 : 1;

    const newService = {
      id: newId,
      name,
      category: finalCat,
      price: finalPrice,
      base_price: finalPrice,
      durationMinutes: finalDuration,
      duration_minutes: finalDuration,
      description: description || '',
      imageUrl: finalImg,
      image_url: finalImg,
      active: true,
      is_active: true
    };

    store.services.push(newService);
    saveStore();

    return success(res, normalizeService(newService), 'Treatment added to catalog.', 201);
  } catch (err) {
    next(err);
  }
};

const updateService = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, category, price, base_price, durationMinutes, duration_minutes, description, imageUrl, image_url, isActive, is_active, active } = req.body;

    // 1. Authoritative MySQL Update
    if (getIsDbConnected()) {
      try {
        const existing = await query('SELECT * FROM services WHERE id = ?', [id]);
        if (!existing || existing.length === 0) return error(res, `Service #${id} not found`, 404);

        const newActive = isActive !== undefined ? isActive : (is_active !== undefined ? is_active : active);

        await query(
          `UPDATE services 
           SET name = COALESCE(?, name),
               category = COALESCE(?, category),
               base_price = COALESCE(?, base_price),
               duration_minutes = COALESCE(?, duration_minutes),
               description = COALESCE(?, description),
               image_url = COALESCE(?, image_url),
               is_active = COALESCE(?, is_active)
           WHERE id = ?`,
          [
            name || null,
            category || null,
            price !== undefined ? price : (base_price !== undefined ? base_price : null),
            durationMinutes !== undefined ? durationMinutes : (duration_minutes !== undefined ? duration_minutes : null),
            description !== undefined ? description : null,
            imageUrl || image_url || null,
            newActive !== undefined ? Boolean(newActive) : null,
            id
          ]
        );

        const rows = await query('SELECT * FROM services WHERE id = ?', [id]);
        return success(res, normalizeService(rows[0]), 'Treatment updated in MySQL database.');
      } catch (dbErr) {
        console.warn('MySQL updateService error:', dbErr.message);
      }
    }

    // 2. Local memory fallback
    const store = getStore();
    const service = store.services.find(s => s.id === id);
    if (!service) return error(res, `Service #${id} not found`, 404);

    Object.assign(service, req.body);
    saveStore();

    return success(res, normalizeService(service), 'Treatment updated.');
  } catch (err) {
    next(err);
  }
};

const toggleStatus = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (getIsDbConnected()) {
      try {
        await query('UPDATE services SET is_active = NOT is_active WHERE id = ?', [id]);
        const rows = await query('SELECT * FROM services WHERE id = ?', [id]);
        return success(res, normalizeService(rows[0]), 'Treatment status toggled in MySQL.');
      } catch (dbErr) {
        console.warn('MySQL toggleStatus error:', dbErr.message);
      }
    }

    const store = getStore();
    const service = store.services.find(s => s.id === id);
    if (!service) return error(res, `Service #${id} not found`, 404);

    service.active = !service.active;
    service.is_active = service.active;
    saveStore();

    return success(res, normalizeService(service), 'Treatment status toggled.');
  } catch (err) {
    next(err);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (getIsDbConnected()) {
      try {
        await query('UPDATE services SET is_active = FALSE WHERE id = ?', [id]);
        return success(res, null, `Treatment #${id} deactivated in MySQL.`);
      } catch (dbErr) {
        console.warn('MySQL deleteService error:', dbErr.message);
      }
    }
    const store = getStore();
    const srv = store.services.find(s => s.id === id);
    if (!srv) return error(res, `Service #${id} not found`, 404);
    srv.is_active = false;
    srv.active = false;
    saveStore();
    return success(res, null, `Treatment #${id} deactivated.`);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  toggleStatus,
  deleteService
};
