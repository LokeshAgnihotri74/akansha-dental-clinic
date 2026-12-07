export const TREATMENT_IMAGE_BY_ID = {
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

export function getTreatmentImage(service, index = 0) {
  if (!service) return TREATMENT_IMAGE_BY_ID[100];

  const existing = service.imageUrl || service.image_url;
  if (existing && String(existing).trim()) {
    return existing;
  }

  const name = String(service.name || '').toLowerCase();
  if (name.includes('checkup') || name.includes('consultation')) return TREATMENT_IMAGE_BY_ID[100];
  if (name.includes('implant')) return TREATMENT_IMAGE_BY_ID[1];
  if (name.includes('root canal') || name.includes('endodontic')) return TREATMENT_IMAGE_BY_ID[2];
  if (name.includes('aligner') || name.includes('brace') || name.includes('orthodontic')) return TREATMENT_IMAGE_BY_ID[3];
  if (name.includes('cleaning') || name.includes('scaling')) return TREATMENT_IMAGE_BY_ID[4];
  if (name.includes('filling') || name.includes('composite')) return TREATMENT_IMAGE_BY_ID[5];
  if (name.includes('wisdom') || name.includes('extraction') || name.includes('removal')) return TREATMENT_IMAGE_BY_ID[6];
  if (name.includes('rehab') || name.includes('laser')) return TREATMENT_IMAGE_BY_ID[7];
  if (name.includes('whitening') || name.includes('bleaching') || name.includes('cosmetic')) return TREATMENT_IMAGE_BY_ID[8];
  if (name.includes('crown') || name.includes('bridge') || name.includes('zirconia')) return TREATMENT_IMAGE_BY_ID[9];
  if (name.includes('pediatric') || name.includes('child') || name.includes('preventive')) return TREATMENT_IMAGE_BY_ID[10];
  if (name.includes('veneer') || name.includes('smile')) return TREATMENT_IMAGE_BY_ID[11];
  if (name.includes('scan') || name.includes('3d')) return TREATMENT_IMAGE_BY_ID[12];

  const idNum = Number(service.id);
  if (TREATMENT_IMAGE_BY_ID[idNum]) return TREATMENT_IMAGE_BY_ID[idNum];

  const fallbackPool = Object.values(TREATMENT_IMAGE_BY_ID);
  return fallbackPool[index % fallbackPool.length];
}
