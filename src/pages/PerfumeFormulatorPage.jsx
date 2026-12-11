import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../services/api';
import { printProductionSheet } from '../utils/printProductionSheet';
import { SearchableSelect } from '../components/SearchableSelect';
import {
  FlaskConical,
  Save,
  Send,
  Plus,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Lock,
  ChevronDown,
  Info,
  Clock,
  GitBranch,
  Printer,
  FileText,
  Search,
  Edit3,
  ArrowLeft,
  FolderOpen,
  List,
  Sparkles,
  Droplet,
  Wand2,
  CheckCircle2,
  ShieldAlert,
  Thermometer,
  Layers,
  X,
  Calculator,
} from 'lucide-react';

function StatusBadge({ status }) {
  const map = {
    DRAFT: { label: 'DRAFT', bg: 'bg-slate-100 text-slate-800 border-slate-300' },
    UNDER_REVIEW: { label: 'UNDER REVIEW', bg: 'bg-amber-100 text-amber-900 border-amber-300' },
    FOR_APPROVAL: { label: 'FOR APPROVAL', bg: 'bg-blue-100 text-blue-900 border-blue-300' },
    APPROVED: { label: 'APPROVED', bg: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    REJECTED: { label: 'REJECTED', bg: 'bg-rose-100 text-rose-900 border-rose-300' },
    SUPERSEDED: { label: 'SUPERSEDED', bg: 'bg-slate-200 text-slate-600 border-slate-400' },
  };

  const conf = map[status] || map.DRAFT;
  return (
    <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full border ${conf.bg}`}>
      {conf.label}
    </span>
  );
}

// Standard Perfume Formula Presets
const PERFUME_PRESETS = [
  {
    id: 'brand-without-water',
    name: 'Perfume Brand (Without Water)',
    category: 'Perfume Brand',
    brandType: 'Brand Core',
    items: [
      { name: 'Ethyl Alcohol', code: 'MAT-ETHYL', matchTerms: ['ethyl alcohol', 'ethanol', 'ethyl'], percentage: '80.00', phase_name: 'Phase A', role: 'Solvent / Base', cost: '0.12' },
      { name: 'Procol (Propylene Glycol)', code: 'MAT-PROCOL', matchTerms: ['procol', 'propylene glycol'], percentage: '3.00', phase_name: 'Phase A', role: 'Humectant', cost: '0.25' },
      { name: 'Parfum / Fragrance Oil', code: 'MAT-PARFUM', matchTerms: ['parfum', 'fragrance oil', 'fragrance'], percentage: '14.00', phase_name: 'Phase B', role: 'Fragrance Concentrate', cost: '1.85' },
      { name: 'Peg-40', code: 'MAT-PEG40', matchTerms: ['peg-40', 'peg 40', 'peg40'], percentage: '1.00', phase_name: 'Phase B', role: 'Solubilizer', cost: '0.45' },
      { name: 'Fixative (Glucam P-20)', code: 'MAT-FIXATIVE', matchTerms: ['fixative', 'glucam p-20', 'glucam'], percentage: '2.00', phase_name: 'Phase C', role: 'Odor Fixative', cost: '0.95' },
    ],
  },
  {
    id: 'brand-with-water',
    name: 'Perfume Brand (With Water)',
    category: 'Perfume Brand',
    brandType: 'Brand Core',
    items: [
      { name: 'Ethyl Alcohol', code: 'MAT-ETHYL', matchTerms: ['ethyl alcohol', 'ethanol', 'ethyl'], percentage: '68.00', phase_name: 'Phase A', role: 'Solvent / Base', cost: '0.12' },
      { name: 'Procol (Propylene Glycol)', code: 'MAT-PROCOL', matchTerms: ['procol', 'propylene glycol'], percentage: '3.00', phase_name: 'Phase A', role: 'Humectant', cost: '0.25' },
      { name: 'Deionized Water', code: 'MAT-WATER', matchTerms: ['deionized water', 'distilled water', 'purified water', 'water'], percentage: '12.00', phase_name: 'Phase A', role: 'Diluent / Solvent', cost: '0.01' },
      { name: 'Parfum / Fragrance Oil', code: 'MAT-PARFUM', matchTerms: ['parfum', 'fragrance oil', 'fragrance'], percentage: '14.00', phase_name: 'Phase B', role: 'Fragrance Concentrate', cost: '1.85' },
      { name: 'Peg-40', code: 'MAT-PEG40', matchTerms: ['peg-40', 'peg 40', 'peg40'], percentage: '1.00', phase_name: 'Phase B', role: 'Solubilizer', cost: '0.45' },
      { name: 'Fixative (Glucam P-20)', code: 'MAT-FIXATIVE', matchTerms: ['fixative', 'glucam p-20', 'glucam'], percentage: '2.00', phase_name: 'Phase C', role: 'Odor Fixative', cost: '0.95' },
    ],
  },
  {
    id: 'nobrand-without-water',
    name: 'Perfume No-Brand (Without Water)',
    category: 'Perfume No-Brand',
    brandType: 'No Brand',
    items: [
      { name: 'Ethyl Alcohol', code: 'MAT-ETHYL', matchTerms: ['ethyl alcohol', 'ethanol', 'ethyl'], percentage: '85.00', phase_name: 'Phase A', role: 'Solvent / Base', cost: '0.12' },
      { name: 'Procol (Propylene Glycol)', code: 'MAT-PROCOL', matchTerms: ['procol', 'propylene glycol'], percentage: '3.00', phase_name: 'Phase A', role: 'Humectant', cost: '0.25' },
      { name: 'Parfum / Fragrance Oil', code: 'MAT-PARFUM', matchTerms: ['parfum', 'fragrance oil', 'fragrance'], percentage: '9.00', phase_name: 'Phase B', role: 'Fragrance Concentrate', cost: '1.85' },
      { name: 'Peg-40', code: 'MAT-PEG40', matchTerms: ['peg-40', 'peg 40', 'peg40'], percentage: '1.00', phase_name: 'Phase B', role: 'Solubilizer', cost: '0.45' },
      { name: 'Fixative (Glucam P-20)', code: 'MAT-FIXATIVE', matchTerms: ['fixative', 'glucam p-20', 'glucam'], percentage: '2.00', phase_name: 'Phase C', role: 'Odor Fixative', cost: '0.95' },
    ],
  },
  {
    id: 'nobrand-with-water',
    name: 'Perfume No-Brand (With Water)',
    category: 'Perfume No-Brand',
    brandType: 'No Brand',
    items: [
      { name: 'Ethyl Alcohol', code: 'MAT-ETHYL', matchTerms: ['ethyl alcohol', 'ethanol', 'ethyl'], percentage: '68.00', phase_name: 'Phase A', role: 'Solvent / Base', cost: '0.12' },
      { name: 'Procol (Propylene Glycol)', code: 'MAT-PROCOL', matchTerms: ['procol', 'propylene glycol'], percentage: '3.00', phase_name: 'Phase A', role: 'Humectant', cost: '0.25' },
      { name: 'Deionized Water', code: 'MAT-WATER', matchTerms: ['deionized water', 'distilled water', 'purified water', 'water'], percentage: '12.00', phase_name: 'Phase A', role: 'Diluent / Solvent', cost: '0.01' },
      { name: 'Parfum / Fragrance Oil', code: 'MAT-PARFUM', matchTerms: ['parfum', 'fragrance oil', 'fragrance'], percentage: '14.00', phase_name: 'Phase B', role: 'Fragrance Concentrate', cost: '1.85' },
      { name: 'Peg-40', code: 'MAT-PEG40', matchTerms: ['peg-40', 'peg 40', 'peg40'], percentage: '1.00', phase_name: 'Phase B', role: 'Solubilizer', cost: '0.45' },
      { name: 'Fixative (Glucam P-20)', code: 'MAT-FIXATIVE', matchTerms: ['fixative', 'glucam p-20', 'glucam'], percentage: '2.00', phase_name: 'Phase C', role: 'Odor Fixative', cost: '0.95' },
    ],
  },
];

function matchPresetMaterial(item, availableMaterials = []) {
  if (!Array.isArray(availableMaterials) || availableMaterials.length === 0) return null;
  const codeLower = String(item.code || '').trim().toLowerCase();
  const nameLower = String(item.name || '').trim().toLowerCase();

  // 1. Exact code match
  const exactCode = availableMaterials.find(m => String(m.code || '').trim().toLowerCase() === codeLower);
  if (exactCode) return exactCode;

  // 2. Exact name match
  const exactName = availableMaterials.find(m => String(m.name || '').trim().toLowerCase() === nameLower);
  if (exactName) return exactName;

  // 3. Synonym / keyword match (most specific term first)
  const terms = (item.matchTerms || [nameLower.split(' ')[0]]).filter(Boolean);
  for (const term of terms) {
    const t = term.toLowerCase();
    const matched = availableMaterials.find(m => String(m.name || '').toLowerCase().includes(t));
    if (matched) return matched;
  }
  return null;
}

export function PerfumeFormulatorPage({ setCurrentPage, initialVersionId, defaultBrandFilter = 'ALL', onNavigateToBatch, onSelectVersion }) {
  const { user } = useAuth();
  const [formulas, setFormulas] = useState([]);
  const [selectedVersionId, setSelectedVersionId] = useState(null);
  const [activeVersion, setActiveVersion] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [availableMaterials, setAvailableMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('APPROVED'); // 'APPROVED' | 'DRAFT'
  const [brandFilter, setBrandFilter] = useState(defaultBrandFilter); // 'ALL' | 'Perfume Brand' | 'Perfume No-Brand'
  const [viewMode, setViewMode] = useState(initialVersionId ? 'editor' : 'list'); // 'list' | 'editor'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Edit Formula Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormulaData, setEditFormulaData] = useState({
    formulaId: null,
    versionId: null,
    code: '',
    name: '',
    category: 'Perfume Brand',
    product_subcategory: 'Eau de Parfum (Concentrated)',
    targetBatchSize: '100.00',
    targetBatchUom: 'kg',
    majorVersion: 1,
    minorVersion: 0,
    revisionReason: '',
    status: 'DRAFT',
  });

  // Create Formula Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newFormulaData, setNewFormulaData] = useState({
    name: '',
    category: 'Perfume Brand',
    product_subcategory: 'Eau de Parfum (Concentrated)',
    targetBatchSize: '100.00',
    targetBatchUom: 'kg',
  });

  // Perfume Quality & Aging Details State (Matches Cosmetic Details Card)
  const [perfumeDetails, setPerfumeDetails] = useState({
    odor_profile: 'Citrus bergamot top, floral heart, warm musk dry-down',
    chilling_temp_c: '4°C',
    chilling_hours: '24',
    maceration_days: '14',
    filtration_status: 'COMPLETED',
    appearance: 'Clear, transparent liquid',
    color: 'Pale light amber',
    target_ph: '5.8 - 6.2',
    remarks: 'Store in airtight stainless steel container during 14-day aging.',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAvailableMaterials();
    fetchFormulas();
    if (initialVersionId) {
      loadVersion(initialVersionId);
      setViewMode('editor');
    }
  }, [initialVersionId]);

  const fetchAvailableMaterials = () => {
    apiFetch('/api/v1/materials')
      .then(res => res.json())
      .then(d => {
        if (d.success) setAvailableMaterials(d.data || []);
      })
      .catch(() => {});
  };

  const fetchFormulas = () => {
    apiFetch('/api/v1/formulas')
      .then(res => res.json())
      .then(d => {
        if (d.success && Array.isArray(d.data)) {
          // Filter perfume formulas (both Brand and No-Brand)
          const perf = d.data.filter(f => {
            const cat = (f.product_category || '').toLowerCase();
            const type = (f.formula_type || '').toLowerCase();
            const name = (f.name || '').toLowerCase();
            return cat.includes('perfume') || type.includes('perfume') || name.includes('perfume');
          });
          setFormulas(perf);
        }
      })
      .catch(() => {});
  };

  const getFilteredDropdownVersions = () => {
    const list = [];
    formulas.forEach(f => {
      // Brand filter
      if (brandFilter !== 'ALL') {
        const catMatch = (f.product_category || '').toLowerCase().includes(brandFilter.toLowerCase());
        const brandMatch = (f.brand_type || '').toLowerCase().includes(brandFilter.toLowerCase());
        if (!catMatch && !brandMatch) return;
      }

      const targetVersions = (f.versions || []).filter(v =>
        activeTab === 'APPROVED' ? v.version_status === 'APPROVED' : v.version_status !== 'APPROVED'
      );

      targetVersions.forEach(v => {
        const text = `${f.code || ''} ${f.name || ''} ${f.product_category || ''} ${f.product_subcategory || ''} V${v.major_version}.${v.minor_version} ${v.version_status}`.toLowerCase();
        if (!searchQuery || text.includes(searchQuery.toLowerCase().trim())) {
          list.push({
            versionId: v.id,
            formulaId: f.id,
            formulaCode: f.code,
            formulaName: f.name,
            product_category: f.product_category || 'Perfume Brand',
            product_subcategory: f.product_subcategory || 'Eau de Parfum (Concentrated)',
            versionStr: `V${v.major_version}.${v.minor_version}`,
            major_version: v.major_version,
            minor_version: v.minor_version,
            revision_reason: v.revision_reason || '',
            target_batch_size: v.target_batch_size || f.reference_batch_size || '100.00',
            target_batch_uom: v.target_batch_uom || f.reference_batch_uom || 'kg',
            status: v.version_status,
          });
        }
      });
    });
    return list;
  };

  const handleSelectFormula = (versionId) => {
    loadVersion(versionId);
    setViewMode('editor');
  };

  const handleBackToList = () => {
    setViewMode('list');
    fetchFormulas();
  };

  const loadVersion = (versionId) => {
    setSelectedVersionId(versionId);
    if (typeof onSelectVersion === 'function') {
      onSelectVersion(versionId);
    }
    apiFetch(`/api/v1/formulas/versions/${versionId}`)
      .then(res => res.json())
      .then(d => {
        if (d.success && d.data) {
          const v = d.data.version;
          const f = d.data.formula;
          setActiveVersion({
            ...v,
            formula_id: f.id,
            formula_code: f.code,
            formula_name: f.name,
            product_category: f.product_category,
            product_subcategory: f.product_subcategory,
            brand_type: f.brand_type || 'Perfume Core',
          });

          const normalizePhase = (pName, idx) => {
            if (!pName) return `Phase ${String.fromCharCode(65 + Math.min(idx, 7))}`;
            const match = String(pName).trim().match(/^Phase\s+([A-Za-z0-9]+)/i);
            if (match) {
              const letter = match[1].toUpperCase();
              if (/^[A-H]$/.test(letter)) return `Phase ${letter}`;
            }
            const lower = String(pName).toLowerCase();
            if (lower.includes('water') || lower.includes('phase a') || lower.includes('solvent') || lower.includes('alcohol')) return 'Phase A';
            if (lower.includes('surfactant') || lower.includes('oil') || lower.includes('phase b') || lower.includes('fragrance') || lower.includes('parfum')) return 'Phase B';
            if (lower.includes('active') || lower.includes('phase c') || lower.includes('fixative') || lower.includes('aging')) return 'Phase C';
            if (lower.includes('cooling') || lower.includes('phase d')) return 'Phase D';
            if (lower.includes('post') || lower.includes('phase e')) return 'Phase E';
            if (lower.includes('phase f')) return 'Phase F';
            if (lower.includes('phase g')) return 'Phase G';
            if (lower.includes('phase h')) return 'Phase H';
            return `Phase ${String.fromCharCode(65 + Math.min(idx, 7))}`;
          };

          const loadedMats = [];
          (d.data.materials || []).forEach((m, idx) => {
            const pName = normalizePhase(m.phase_name, idx);

            loadedMats.push({
              material_id: m.material_id,
              material_code_snapshot: m.material_code || m.material_code_snapshot,
              material_name_snapshot: m.material_name || m.material_name_snapshot,
              uom_snapshot: 'g',
              raw_uom: m.material_uom || m.uom || 'g',
              percentage: String(m.percentage || '0.00'),
              function_name: m.role || m.function_name || 'Ingredient',
              phase_name: pName,
              cost: m.cost || '0.00',
              addition_order: loadedMats.length + 1,
            });
          });

          // Sort materials so Phase A items are always grouped together, then Phase B, Phase C, etc.
          const getPhaseRank = (phaseStr) => {
            if (!phaseStr) return 99;
            const s = String(phaseStr).trim().toLowerCase();
            const match = s.match(/phase\s+([a-z0-9]+)/i);
            if (match) return match[1].toUpperCase().charCodeAt(0);
            if (s.includes('phase a') || s.includes('solvent') || s.includes('water')) return 65;
            if (s.includes('phase b') || s.includes('fragrance') || s.includes('oil')) return 66;
            if (s.includes('phase c') || s.includes('fixative') || s.includes('aging')) return 67;
            return 99;
          };
          loadedMats.sort((a, b) => getPhaseRank(a.phase_name) - getPhaseRank(b.phase_name));

          // Fallback to standard preset if empty (never fabricate fake material IDs)
          if (loadedMats.length === 0) {
            setMaterials(PERFUME_PRESETS[0].items.map((it, idx) => {
              const matchedMat = matchPresetMaterial(it, availableMaterials);
              return {
                material_id: matchedMat ? matchedMat.id : '',
                material_code_snapshot: matchedMat?.code || it.code,
                material_name_snapshot: matchedMat?.name || it.name,
                uom_snapshot: 'g',
                raw_uom: matchedMat?.uom || 'g',
                percentage: it.percentage,
                function_name: it.role,
                phase_name: it.phase_name,
                cost: matchedMat?.cost || it.cost || '0.00',
                addition_order: idx + 1,
                _presetItem: it,
              };
            }));
          } else {
            setMaterials(loadedMats);
          }

          if (d.data.categoryDetails) {
            setPerfumeDetails(prev => ({ ...prev, ...d.data.categoryDetails }));
          }
        }
      });
  };

  // Auto-resolve any unlinked preset placeholder rows once availableMaterials loads
  useEffect(() => {
    if (availableMaterials.length === 0) return;
    setMaterials(prev => {
      let changed = false;
      const next = prev.map(m => {
        if (!m.material_id && m._presetItem) {
          const matchedMat = matchPresetMaterial(m._presetItem, availableMaterials);
          if (matchedMat) {
            changed = true;
            return {
              ...m,
              material_id: matchedMat.id,
              material_code_snapshot: matchedMat.code,
              material_name_snapshot: matchedMat.name,
              raw_uom: matchedMat.uom || 'g',
              cost: matchedMat.cost || m.cost || '0.00',
            };
          }
        }
        return m;
      });
      return changed ? next : prev;
    });
  }, [availableMaterials]);

  const getUnlinkedMaterials = (rows = materials) => {
    return (rows || []).filter(m => {
      const mId = Number(m.material_id);
      if (!Number.isFinite(mId) || mId <= 0) return true;
      if (availableMaterials.length > 0 && !availableMaterials.some(mat => Number(mat.id) === mId)) {
        return true;
      }
      return false;
    });
  };

  const getCostPerGram = (m) => {
    const c = parseFloat(m.cost || 0);
    const u = String(m.raw_uom || m.uom || 'g').trim().toLowerCase();
    if (u === 'kg') return c / 1000;
    return c;
  };

  const rawTotalPct = materials.reduce((acc, m) => {
    const val = parseFloat(m.percentage);
    return acc + (isNaN(val) ? 0 : val);
  }, 0);
  const totalPctNum = Math.round((rawTotalPct + Number.EPSILON) * 100) / 100;
  const totalPct = totalPctNum.toFixed(2);
  const isValidPct = Math.abs(totalPctNum - 100) <= 0.01;

  const isReadOnly = activeVersion && (activeVersion.version_status === 'APPROVED' || activeVersion.version_status === 'SUPERSEDED' || activeVersion.version_status === 'LOCKED');

  const addLine = (phaseName = 'Phase A') => {
    const mat = availableMaterials[0];
    setMaterials([
      ...materials,
      {
        material_id: mat ? mat.id : '',
        material_code_snapshot: mat ? mat.code : '',
        material_name_snapshot: mat ? mat.name : '',
        uom_snapshot: 'g',
        raw_uom: mat?.uom || 'g',
        percentage: '0.00',
        function_name: 'Ingredient',
        phase_name: phaseName,
        cost: mat?.cost || '0.00',
        addition_order: materials.length + 1,
      },
    ]);
  };

  const removeLine = (idx) => {
    const updated = materials.filter((_, i) => i !== idx);
    setMaterials(updated);
  };

  const handleMaterialChange = (idx, field, val) => {
    const next = [...materials];
    if (field === 'material_id') {
      const mat = availableMaterials.find(m => Number(m.id) === Number(val));
      if (mat) {
        next[idx] = {
          ...next[idx],
          material_id: mat.id,
          material_code_snapshot: mat.code,
          material_name_snapshot: mat.name,
          uom_snapshot: 'g',
          raw_uom: mat.uom || 'g',
          cost: mat.cost || '0.00',
          _presetItem: undefined,
        };
      }
    } else {
      next[idx] = { ...next[idx], [field]: val };
    }
    setMaterials(next);
  };

  // Auto-Balance to 100.00% by adjusting Ethyl Alcohol or Water
  const handleAutoBalance = () => {
    const diff = 100 - totalPctNum;
    if (Math.abs(diff) < 0.0001) return;

    const next = [...materials];
    let solventIdx = next.findIndex(m => (m.material_name_snapshot || '').toLowerCase().includes('ethyl'));
    if (solventIdx === -1) {
      solventIdx = next.findIndex(m => (m.material_name_snapshot || '').toLowerCase().includes('water'));
    }
    if (solventIdx === -1) solventIdx = 0;

    const currentVal = parseFloat(next[solventIdx].percentage) || 0;
    const newVal = Math.max(0, currentVal + diff);
    next[solventIdx].percentage = newVal.toFixed(2);
    setMaterials(next);
  };

  // Quick load template preset
  const handleLoadPresetTemplate = (presetId) => {
    const preset = PERFUME_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    const unmatchedNames = [];
    const loaded = preset.items.map((it, idx) => {
      const matchedMat = matchPresetMaterial(it, availableMaterials);
      if (!matchedMat) unmatchedNames.push(`${it.name} (${it.percentage}%)`);

      return {
        material_id: matchedMat ? matchedMat.id : '',
        material_code_snapshot: matchedMat?.code || it.code,
        material_name_snapshot: matchedMat?.name || it.name,
        uom_snapshot: 'g',
        raw_uom: matchedMat?.uom || 'g',
        percentage: it.percentage,
        function_name: it.role,
        phase_name: it.phase_name,
        cost: matchedMat?.cost || it.cost || '0.00',
        addition_order: idx + 1,
        _presetItem: it,
      };
    });

    setMaterials(loaded);
    if (unmatchedNames.length > 0) {
      alert(
        `Template loaded, but the following preset ingredient(s) were not found in your Raw Materials library:\n\n• ${unmatchedNames.join('\n• ')}\n\nPlease select matching raw materials from the dropdown before saving or submitting.`
      );
    }
  };

  const saveDraft = () => {
    if (!selectedVersionId || saving) return Promise.resolve(false);
    const unlinked = getUnlinkedMaterials(materials);
    if (unlinked.length > 0) {
      const names = unlinked.map(m => `${m.material_name_snapshot || 'Unnamed Material'} (${m.percentage || 0}%)`).join(', ');
      alert(`Save Blocked: Please select a valid Raw Material from the dropdown for: ${names}`);
      return Promise.resolve(false);
    }
    setSaving(true);
    return apiFetch(`/api/v1/formulas/versions/${selectedVersionId}`, {
      method: 'PUT',
      body: JSON.stringify({
        lockVersion: activeVersion.lock_version,
        targetBatchSize: activeVersion.target_batch_size,
        targetBatchUom: activeVersion.target_batch_uom || 'kg',
        materials,
        categoryDetails: perfumeDetails,
      }),
    })
      .then(res => res.json())
      .then(d => {
        setSaving(false);
        if (d.success) {
          loadVersion(selectedVersionId);
          return true;
        } else {
          alert(`Save Error: ${d.message}`);
          return false;
        }
      })
      .catch(err => {
        setSaving(false);
        alert(`Save Error: ${err.message}`);
        return false;
      });
  };

  const handleCreateRevision = async () => {
    if (!activeVersion?.formula_id || saving) return;
    setSaving(true);
    try {
      if (activeVersion.version_status === 'DRAFT') {
        await saveDraft();
      }
      const res = await apiFetch(`/api/v1/formulas/${activeVersion.formula_id}/revisions`, {
        method: 'POST',
        body: JSON.stringify({
          revisionReason: `Draft revision from V${activeVersion.major_version}.${activeVersion.minor_version}`,
          parentVersionId: activeVersion.id,
        }),
      });
      const d = await res.json();
      if (d.success && (d.data?.version_id || d.versionId)) {
        const newVerId = d.data?.version_id || d.versionId;
        alert(`New perfume draft version ${d.data?.version || 'V2.0'} created successfully!`);
        setActiveTab('DRAFT');
        await fetchFormulas();
        await loadVersion(newVerId);
      } else {
        alert(`Revision Error: ${d.message}`);
      }
    } catch (err) {
      alert(`Revision Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFormula = async () => {
    if (!activeVersion?.formula_id) return;
    const confirmed = window.confirm(`Are you sure you want to delete Perfume Formula ${activeVersion.formula_code} (${activeVersion.formula_name})?\n\nThis will permanently delete the formula and all its versions.`);
    if (!confirmed) return;

    try {
      const res = await apiFetch(`/api/v1/formulas/${activeVersion.formula_id}`, {
        method: 'DELETE',
      });
      const d = await res.json();
      if (d.success) {
        alert(`Perfume formula ${activeVersion.formula_code} deleted successfully.`);
        handleBackToList();
      } else {
        alert(`Delete Error: ${d.message}`);
      }
    } catch (err) {
      alert(`Delete Error: ${err.message}`);
    }
  };

  const handleDeleteFormulaFromList = async (item, e) => {
    if (e) e.stopPropagation();
    if (!item?.formulaId) return;
    const confirmed = window.confirm(`Are you sure you want to delete Perfume Formula ${item.formulaCode} (${item.formulaName})?\n\nThis will permanently delete the formula and all its versions.`);
    if (!confirmed) return;

    try {
      const res = await apiFetch(`/api/v1/formulas/${item.formulaId}`, {
        method: 'DELETE',
      });
      const d = await res.json();
      if (d.success) {
        alert(`Perfume formula ${item.formulaCode} deleted successfully.`);
        if (activeVersion && activeVersion.formula_id === item.formulaId) {
          setActiveVersion(null);
          setSelectedVersionId(null);
        }
        await fetchFormulas();
      } else {
        alert(`Delete Error: ${d.message}`);
      }
    } catch (err) {
      alert(`Delete Error: ${err.message}`);
    }
  };

  const handleOpenEditModalFromList = (item, e) => {
    if (e) e.stopPropagation();
    setEditFormulaData({
      formulaId: item.formulaId,
      versionId: item.versionId,
      code: item.formulaCode || '',
      name: item.formulaName || '',
      category: item.product_category || 'Perfume Brand',
      product_subcategory: item.product_subcategory || 'Eau de Parfum (Concentrated)',
      targetBatchSize: item.target_batch_size || '100.00',
      targetBatchUom: item.target_batch_uom || 'kg',
      majorVersion: item.major_version ?? 1,
      minorVersion: item.minor_version ?? 0,
      revisionReason: item.revision_reason || '',
      status: item.status,
    });
    setIsEditModalOpen(true);
  };

  const handleOpenEditModalFromWorkspace = () => {
    if (!activeVersion) return;
    setEditFormulaData({
      formulaId: activeVersion.formula_id,
      versionId: activeVersion.id,
      code: activeVersion.formula_code || '',
      name: activeVersion.formula_name || '',
      category: activeVersion.product_category || 'Perfume Brand',
      product_subcategory: activeVersion.product_subcategory || 'Eau de Parfum (Concentrated)',
      targetBatchSize: activeVersion.target_batch_size || '100.00',
      targetBatchUom: activeVersion.target_batch_uom || 'kg',
      majorVersion: activeVersion.major_version ?? 1,
      minorVersion: activeVersion.minor_version ?? 0,
      revisionReason: activeVersion.revision_reason || '',
      status: activeVersion.version_status,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEditFormula = async (openWorkspaceAfter = false) => {
    if (!editFormulaData.formulaId || saving) return;
    setSaving(true);
    try {
      // 1. Update Formula Master
      const res1 = await apiFetch(`/api/v1/formulas/${editFormulaData.formulaId}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: editFormulaData.name.trim(),
          code: editFormulaData.code.trim(),
          product_category: editFormulaData.category,
          product_subcategory: editFormulaData.product_subcategory,
          brand_type: (editFormulaData.category || '').includes('No-Brand') ? 'No Brand' : 'Perfume Brand',
        }),
      });
      const d1 = await res1.json();
      if (!res1.ok || !d1.success) throw new Error(d1.message || 'Failed to update formula master.');

      // 2. Update Formula Version numbers & reason
      if (editFormulaData.versionId) {
        const res2 = await apiFetch(`/api/v1/formulas/versions/${editFormulaData.versionId}/rename`, {
          method: 'PUT',
          body: JSON.stringify({
            majorVersion: editFormulaData.majorVersion,
            minorVersion: editFormulaData.minorVersion,
            revisionReason: editFormulaData.revisionReason,
          }),
        });
        const d2 = await res2.json();
        if (!res2.ok || !d2.success) throw new Error(d2.message || 'Failed to update version number.');

        // 3. Update target batch size if draft
        if (editFormulaData.status === 'DRAFT' && editFormulaData.targetBatchSize) {
          await apiFetch(`/api/v1/formulas/versions/${editFormulaData.versionId}`, {
            method: 'PUT',
            body: JSON.stringify({
              targetBatchSize: editFormulaData.targetBatchSize,
              targetBatchUom: editFormulaData.targetBatchUom,
            }),
          }).catch(() => {});
        }
      }

      alert('Perfume formula updated successfully!');
      setIsEditModalOpen(false);
      await fetchFormulas();

      if (openWorkspaceAfter && editFormulaData.versionId) {
        handleSelectFormula(editFormulaData.versionId);
      } else if (selectedVersionId && selectedVersionId === editFormulaData.versionId) {
        await loadVersion(editFormulaData.versionId);
      }
    } catch (err) {
      alert(`Update Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleWorkflow = async (action) => {
    if (!selectedVersionId) return;

    if (action === 'SUBMIT' || action === 'ENDORSE' || action === 'APPROVE') {
      if (!materials || materials.length === 0) {
        alert('Workflow Submission Blocked: Please add perfume composition materials summing to 100.00%.');
        return;
      }
      const unlinked = getUnlinkedMaterials(materials);
      if (unlinked.length > 0) {
        const names = unlinked.map(m => `${m.material_name_snapshot || 'Unnamed Material'} (${m.percentage || 0}%)`).join(', ');
        alert(`Workflow Submission Blocked: The following ingredient(s) are not linked to a valid Raw Material in the database: ${names}. Please select a valid material from the dropdown first.`);
        return;
      }
      if (!isValidPct) {
        alert(`Workflow Submission Blocked: Total formula percentage is ${totalPct}%. Total must equal 100.00% before approval.`);
        return;
      }

      setSaving(true);
      try {
        const saveRes = await apiFetch(`/api/v1/formulas/versions/${selectedVersionId}`, {
          method: 'PUT',
          body: JSON.stringify({
            lockVersion: activeVersion.lock_version,
            targetBatchSize: activeVersion.target_batch_size,
            targetBatchUom: activeVersion.target_batch_uom || 'kg',
            materials,
            categoryDetails: perfumeDetails,
          }),
        });
        const saveData = await saveRes.json();
        setSaving(false);
        if (!saveRes.ok || !saveData.success) {
          alert(`Auto-Save Error: ${saveData.message}`);
          return;
        }
      } catch (err) {
        setSaving(false);
        alert(`Auto-Save Error: ${err.message}`);
        return;
      }
    }

    try {
      const res = await apiFetch(`/api/v1/formulas/versions/${selectedVersionId}/workflow`, {
        method: 'POST',
        body: JSON.stringify({ action }),
      });
      const d = await res.json();
      if (res.ok && d.success) {
        alert(`Workflow action '${action}' completed! Formula transitioned to ${d.message.split('to ')[1] || 'new state'}.`);
        loadVersion(selectedVersionId);
        fetchFormulas();
      } else {
        alert(`Workflow Warning: ${d.message || 'Operation failed'}`);
      }
    } catch (err) {
      alert(`Workflow Error: ${err.message}`);
    }
  };

  // Create New Formula
  const handleCreateNewFormula = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res1 = await apiFetch('/api/v1/formulas', {
        method: 'POST',
        body: JSON.stringify({
          name: newFormulaData.name,
          category: newFormulaData.category,
          product_category: newFormulaData.category,
          product_subcategory: newFormulaData.product_subcategory,
          brand_type: newFormulaData.category.includes('No-Brand') ? 'No Brand' : 'Perfume Brand',
          reference_batch_size: newFormulaData.targetBatchSize,
          reference_batch_uom: newFormulaData.targetBatchUom,
          revision_reason: 'Initial Perfume Formulation',
        }),
      });
      const data1 = await res1.json();
      if (!res1.ok || !data1.success) {
        throw new Error(data1.message || 'Failed to create formula master.');
      }

      const versionId = data1.versionId || data1.data?.version_id;
      const isNoBrand = (newFormulaData.category || '').toLowerCase().includes('no-brand');
      const preset = PERFUME_PRESETS.find(p => p.id === (isNoBrand ? 'nobrand-without-water' : 'brand-without-water')) || PERFUME_PRESETS[0];

      const initialMaterials = preset.items.map((it, idx) => {
        const matchedMat = matchPresetMaterial(it, availableMaterials);
        return {
          material_id: matchedMat ? matchedMat.id : null,
          material_code_snapshot: matchedMat?.code || it.code,
          material_name_snapshot: matchedMat?.name || it.name,
          percentage: it.percentage,
          addition_order: idx + 1,
          phase_name: it.phase_name,
          role: it.role,
        };
      });

      const allMatched = initialMaterials.every(m => Number.isFinite(Number(m.material_id)) && Number(m.material_id) > 0);
      if (allMatched) {
        await apiFetch(`/api/v1/formulas/versions/${versionId}`, {
          method: 'PUT',
          body: JSON.stringify({
            materials: initialMaterials,
            targetBatchSize: newFormulaData.targetBatchSize,
            targetBatchUom: newFormulaData.targetBatchUom,
            categoryDetails: perfumeDetails,
          }),
        });
      } else {
        // Only update batch size/specs so loadVersion populates the editable preset with unmatched rows clearly highlighted
        await apiFetch(`/api/v1/formulas/versions/${versionId}`, {
          method: 'PUT',
          body: JSON.stringify({
            targetBatchSize: newFormulaData.targetBatchSize,
            targetBatchUom: newFormulaData.targetBatchUom,
            categoryDetails: perfumeDetails,
          }),
        });
      }

      setIsCreateModalOpen(false);
      await fetchFormulas();
      await loadVersion(versionId);
      setViewMode('editor');
    } catch (err) {
      alert(`Error creating perfume formula: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 max-w-7xl mx-auto font-sans text-slate-900">
      {/* Top Header (Matches Cosmetic Workspace Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 shrink-0" /> Perfume Formulation Workspace
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Phase-based perfume formulation editor (Phase A: Base/Solvents, Phase B: Fragrance Premix, Phase C: Fixatives), Maceration & Aging specs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {viewMode === 'editor' && activeVersion ? (
            <button
              onClick={handleBackToList}
              className="w-full sm:w-auto justify-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition flex items-center gap-2 border border-slate-300 shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-600" />
              <span>← Back to Formula List</span>
            </button>
          ) : (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full sm:w-auto justify-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>+ Create New Perfume Formula</span>
            </button>
          )}
        </div>
      </div>

      {/* VIEW MODE 1: Master Perfume Formulation Directory List */}
      {(viewMode === 'list' || !activeVersion) ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 sm:p-6 space-y-4 sm:space-y-6">
          {/* Directory Header & Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-amber-600 shrink-0" />
                Perfume Master Formulation Directory
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any perfume formulation below to open and edit its workspace.
              </p>
            </div>

            {/* Approved vs Draft Tabs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
              {/* Brand vs No-Brand Sub-filter */}
              <div className="grid grid-cols-3 sm:flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-[11px] sm:text-xs font-semibold gap-1">
                <button
                  onClick={() => setBrandFilter('ALL')}
                  className={`px-2 sm:px-3 py-1.5 sm:py-1 rounded-lg transition text-center ${brandFilter === 'ALL' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setBrandFilter('Perfume Brand')}
                  className={`px-2 sm:px-3 py-1.5 sm:py-1 rounded-lg transition text-center ${brandFilter === 'Perfume Brand' ? 'bg-white text-amber-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Brand
                </button>
                <button
                  onClick={() => setBrandFilter('Perfume No-Brand')}
                  className={`px-2 sm:px-3 py-1.5 sm:py-1 rounded-lg transition text-center ${brandFilter === 'Perfume No-Brand' ? 'bg-white text-purple-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  No-Brand
                </button>
              </div>

              {/* Status Tab Group */}
              <div className="grid grid-cols-2 sm:flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 shadow-xs gap-1">
                <button
                  onClick={() => setActiveTab('APPROVED')}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    activeTab === 'APPROVED'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Approved</span>
                </button>
                <button
                  onClick={() => setActiveTab('DRAFT')}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    activeTab === 'DRAFT'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Drafts ({formulas.flatMap(f => (f.versions || []).filter(v => v.version_status !== 'APPROVED')).length})</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search perfume formula by name, code, or brand..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 font-medium focus:bg-white focus:border-amber-600 focus:outline-none shadow-xs"
            />
          </div>

          {/* Perfume List Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Code</th>
                  <th className="p-3.5">Formula Name</th>
                  <th className="p-3.5">Category / Subcategory</th>
                  <th className="p-3.5">Version</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {getFilteredDropdownVersions().length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-500">
                      No perfume formulations found matching this filter. Click <strong>"+ Create New Perfume Formula"</strong> to start formulating!
                    </td>
                  </tr>
                ) : (
                  getFilteredDropdownVersions().map(item => (
                    <tr
                      key={item.versionId}
                      onClick={() => handleSelectFormula(item.versionId)}
                      className="hover:bg-amber-50/60 cursor-pointer transition-colors group"
                    >
                      <td className="p-3.5 font-mono font-bold text-amber-700">{item.formulaCode}</td>
                      <td className="p-3.5 font-bold text-slate-900 group-hover:text-amber-800">
                        {item.formulaName}
                      </td>
                      <td className="p-3.5 text-slate-600 font-medium">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold mr-1.5">
                          {item.product_category}
                        </span>
                        {item.product_subcategory}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-slate-800">
                        {item.versionStr}
                      </td>
                      <td className="p-3.5">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            onClick={(e) => handleOpenEditModalFromList(item, e)}
                            className="px-2.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg font-bold text-xs transition inline-flex items-center gap-1 shadow-xs"
                            title="Edit Formula Details"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-950" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectFormula(item.versionId);
                            }}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold text-xs transition inline-flex items-center gap-1 border border-slate-300 shadow-xs"
                            title="Open Formula in Workspace"
                          >
                            <span>Open</span>
                            <span>→</span>
                          </button>
                          <button
                            onClick={(e) => handleDeleteFormulaFromList(item, e)}
                            className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg font-bold text-xs transition inline-flex items-center gap-1 border border-rose-200 shadow-xs hover:border-rose-300"
                            title="Delete Formula"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* VIEW MODE 2: Opened Perfume Formulation Editor Workspace (Matches Cosmetics) */
        <>
          {/* Selected Formula Master Details Banner */}
          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="break-words">{activeVersion.formula_name}</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    {activeVersion.product_category || 'Perfume'} {activeVersion.product_subcategory ? `• ${activeVersion.product_subcategory}` : ''}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200 font-mono shadow-xs" title="Unique Compounding Control Code">
                  {activeVersion.compounding_code || 'CP-PRF-0001'}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-mono">
                  V{activeVersion.major_version}.{activeVersion.minor_version}
                </span>
                <StatusBadge status={activeVersion.version_status} />
                <button
                  onClick={handleOpenEditModalFromWorkspace}
                  className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-md text-xs font-bold flex items-center gap-1 border border-amber-200 transition shadow-xs"
                  title="Rename / Edit Formula Details"
                >
                  <Edit3 className="w-3.5 h-3.5 text-amber-700" />
                  <span>Rename / Edit</span>
                </button>
                <button
                  onClick={handleDeleteFormula}
                  className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-md text-xs font-bold flex items-center gap-1 border border-rose-200 transition shadow-xs"
                  title="Delete Formula"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-1">
              <div>
                <span className="text-slate-500 block font-medium">Brand Classification</span>
                <span className="font-semibold text-slate-900">{activeVersion.brand_type || 'Perfume Core'}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-medium mb-1">Ref. Batch Size</span>
                {!isReadOnly ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={activeVersion.target_batch_size || '100.00'}
                      onChange={e => {
                        const val = e.target.value;
                        setActiveVersion(prev => ({ ...prev, target_batch_size: val }));
                      }}
                      className="w-28 bg-white border border-amber-400 rounded px-2 py-1 font-mono font-bold text-slate-900 text-xs focus:outline-none focus:border-amber-600 shadow-xs"
                      title="Edit Target Batch Size"
                    />
                    <span className="font-mono font-bold text-slate-700 text-xs">{activeVersion.target_batch_uom || 'kg'}</span>
                  </div>
                ) : (
                  <span className="font-mono font-bold text-slate-900">{Number(activeVersion.target_batch_size || 100).toFixed(1)} {activeVersion.target_batch_uom || 'kg'}</span>
                )}
              </div>
              <div>
                <span className="text-slate-500 block font-medium">Change Type</span>
                <span className="font-semibold text-slate-900">{activeVersion.change_type || 'INITIAL'}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-medium">Revision Reason</span>
                <span className="text-slate-700 truncate block" title={activeVersion.revision_reason}>{activeVersion.revision_reason || 'Initial perfume formula creation'}</span>
              </div>
            </div>
          </div>

          {/* Percentage Counter Indicator Banner */}
          <div className="bg-white p-3.5 sm:p-4 rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-3 border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className={`px-2.5 py-2 rounded-xl font-bold font-mono text-xs sm:text-sm flex items-center gap-1.5 shrink-0 ${isValidPct ? 'bg-emerald-50 text-emerald-900 border border-emerald-300' : 'bg-rose-50 text-rose-900 border border-rose-300'}`}>
                {isValidPct ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />}
                Total: {totalPct}%
              </div>
              <span className="text-xs text-slate-700 font-medium">
                {isValidPct ? '✅ Formula total equals 100.00% within tolerance.' : `⚠️ Imbalanced by ${(100 - totalPctNum).toFixed(2)}%. Must equal 100.00% before approval.`}
              </span>

              {!isReadOnly && (
                <button
                  type="button"
                  onClick={handleAutoBalance}
                  title="Automatically adjust Ethyl Alcohol/Water percentage to sum to 100.00%"
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-2xs"
                >
                  <Wand2 className="w-3.5 h-3.5 text-amber-600" /> Auto-Balance 100%
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {activeVersion.version_status === 'DRAFT' && (
                <>
                  {/* Quick Preset Ratios Dropdown */}
                  <div className="relative w-full sm:w-auto">
                    <select
                      onChange={e => e.target.value && handleLoadPresetTemplate(e.target.value)}
                      defaultValue=""
                      className="w-full sm:w-auto max-w-full px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-lg text-xs font-bold border border-slate-300 shadow-2xs"
                    >
                      <option value="" disabled>Load Standard Template...</option>
                      <option value="brand-without-water">Brand (Without Water: 80% Ethyl)</option>
                      <option value="brand-with-water">Brand (With Water: 68% Ethyl, 12% Water)</option>
                      <option value="nobrand-without-water">No-Brand (Without Water: 85% Ethyl)</option>
                      <option value="nobrand-with-water">No-Brand (With Water: 68% Ethyl, 12% Water)</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (typeof onNavigateToBatch === 'function') {
                        onNavigateToBatch(activeVersion.id);
                      } else if (typeof setCurrentPage === 'function') {
                        setCurrentPage('batch-calculator');
                      }
                    }}
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-2xs"
                    title="Scale this formula in Batch Calculator"
                  >
                    <Calculator className="w-3.5 h-3.5" /> Batch Calc
                  </button>
                  <button onClick={async () => { const ok = await saveDraft(); if (ok) alert('Perfume draft saved successfully!'); }} disabled={saving} className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-300">
                    <Save className="w-3.5 h-3.5 text-slate-600" /> {saving ? 'Saving...' : 'Save Draft'}
                  </button>
                  <button onClick={() => handleWorkflow('SUBMIT')} disabled={saving} className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs disabled:opacity-50">
                    <Send className="w-3.5 h-3.5" /> Submit for Review
                  </button>
                </>
              )}
              {activeVersion.version_status === 'UNDER_REVIEW' && (
                <button onClick={() => handleWorkflow('ENDORSE')} disabled={saving} className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold disabled:opacity-50">
                  Endorse for Approval
                </button>
              )}
              {activeVersion.version_status !== 'APPROVED' && activeVersion.version_status !== 'SUPERSEDED' && activeVersion.version_status !== 'LOCKED' && (
                <button onClick={() => handleWorkflow('APPROVE')} disabled={saving} className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs disabled:opacity-50 transition">
                  <CheckCircle className="w-4 h-4" /> Approve Version
                </button>
              )}
              {isReadOnly && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof onNavigateToBatch === 'function') {
                        onNavigateToBatch(activeVersion.id);
                      } else if (typeof setCurrentPage === 'function') {
                        setCurrentPage('batch-calculator');
                      }
                    }}
                    className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
                    title="Scale batch weight for this formula in Batch Calculator"
                  >
                    <Calculator className="w-4 h-4" /> Scale in Batch Calculator
                  </button>
                  <button
                    onClick={() => printProductionSheet({
                      isPerfume: true,
                      version: { ...activeVersion, isPerfume: true },
                      formula: { code: activeVersion.formula_code, name: activeVersion.formula_name, product_category: 'Perfume', isPerfume: true },
                      materials,
                      categoryDetails: perfumeDetails,
                      user
                    })}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                  >
                    <Printer className="w-4 h-4" /> Save / Export PDF
                  </button>
                  <button
                    onClick={handleCreateRevision}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <GitBranch className="w-3.5 h-3.5" /> Create New Revision (Draft)
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Read Only Warning Banner for Approved Versions */}
          {isReadOnly && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-medium shadow-xs">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  This perfume formulation is <strong>{activeVersion.version_status}</strong> (read-only). To edit materials or adjust percentages:
                </span>
              </div>
              <button
                type="button"
                onClick={handleCreateRevision}
                disabled={saving}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-xs shrink-0 self-start sm:self-auto transition"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Unlock & Create Editable Draft</span>
              </button>
            </div>
          )}

          {/* Composition Table */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="font-bold text-slate-900 text-sm">Phase-Based Composition Table</h3>
              {!isReadOnly && (
                <button onClick={() => addLine('Phase A')} className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg text-xs font-semibold flex items-center gap-1 border border-blue-200">
                  <Plus className="w-3.5 h-3.5" /> Add Material Line
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200 uppercase">
                  <tr>
                    <th className="p-3">Phase</th>
                    <th className="p-3 min-w-[300px]">Material / Ingredient</th>
                    <th className="p-3 text-right">Unit Cost (PHP/g)</th>
                    <th className="p-3 text-right">Line Cost (PHP)</th>
                    <th className="p-3">Percentage (%)</th>
                    <th className="p-3 text-right">Req. Weight (g)</th>
                    <th className="p-3">UOM</th>
                    {!isReadOnly && <th className="p-3 text-center">Remove</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {materials.map((m, idx) => {
                    const unitCostG = getCostPerGram(m);
                    const batchSizeG = parseFloat(activeVersion?.target_batch_size || 100);
                    const pct = parseFloat(m.percentage || 0);
                    const reqWeightGrams = (pct / 100) * batchSizeG;
                    const lineCost = reqWeightGrams * unitCostG;

                    const mIdNum = Number(m.material_id);
                    const isUnlinkedMaterial = !Number.isFinite(mIdNum) || mIdNum <= 0 || (availableMaterials.length > 0 && !availableMaterials.some(mat => Number(mat.id) === mIdNum));

                    return (
                      <tr key={idx} className={isUnlinkedMaterial && !isReadOnly ? 'bg-amber-50/70 hover:bg-amber-50' : 'hover:bg-slate-50'}>
                        <td className="p-3">
                          {isReadOnly ? (
                            <span className="font-semibold text-slate-900">{m.phase_name}</span>
                          ) : (
                            <select
                              value={['Phase A', 'Phase B', 'Phase C', 'Phase D', 'Phase E', 'Phase F', 'Phase G', 'Phase H'].includes(m.phase_name) ? m.phase_name : `Phase ${String.fromCharCode(65 + Math.min(idx, 7))}`}
                              onChange={e => handleMaterialChange(idx, 'phase_name', e.target.value)}
                              className="bg-white border border-slate-300 rounded px-2.5 py-1 text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-600 w-32 shadow-xs"
                            >
                              <option value="Phase A">Phase A</option>
                              <option value="Phase B">Phase B</option>
                              <option value="Phase C">Phase C</option>
                              <option value="Phase D">Phase D</option>
                              <option value="Phase E">Phase E</option>
                              <option value="Phase F">Phase F</option>
                              <option value="Phase G">Phase G</option>
                              <option value="Phase H">Phase H</option>
                            </select>
                          )}
                        </td>
                        <td className="p-3">
                          {isReadOnly ? (
                            <span className="font-medium text-slate-900">{m.material_name_snapshot}</span>
                          ) : (
                            <div className="space-y-1">
                              <SearchableSelect
                                value={isUnlinkedMaterial ? '' : m.material_id}
                                onChange={(val) => handleMaterialChange(idx, 'material_id', val)}
                                options={availableMaterials}
                                getOptionValue={(mat) => mat.id}
                                getOptionLabel={(mat) => mat.name}
                                placeholder={m.material_name_snapshot ? `-- Select material for: ${m.material_name_snapshot} --` : '-- Select Material / Ingredient --'}
                                searchPlaceholder="Type to search perfume raw material..."
                                widthClass="w-full min-w-[280px]"
                              />
                              {isUnlinkedMaterial && (
                                <p className="text-[11px] text-amber-800 font-semibold">
                                  ⚠️ &ldquo;{m.material_name_snapshot || 'Ingredient'}&rdquo; not linked to a Raw Material — please select one from the list.
                                </p>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="p-3 text-right font-mono text-slate-600 font-semibold">
                          PHP {unitCostG.toFixed(1)}
                        </td>
                        <td className="p-3 text-right font-mono text-blue-700 font-bold">
                          PHP {lineCost.toFixed(1)}
                        </td>
                        <td className="p-3">
                          {isReadOnly ? (
                            <span className="font-mono font-bold text-slate-900">{Number(m.percentage || 0).toFixed(2)}%</span>
                          ) : (
                            <input
                              type="number"
                              step="any"
                              value={m.percentage}
                              onChange={e => handleMaterialChange(idx, 'percentage', e.target.value)}
                              className="w-28 bg-white border border-slate-300 rounded px-2 py-1 text-xs text-slate-900 font-mono font-bold focus:outline-none focus:border-blue-600 shadow-xs"
                            />
                          )}
                        </td>
                        <td className="p-3 text-right font-mono text-emerald-800 font-bold">
                          {reqWeightGrams.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} g
                        </td>
                        <td className="p-3 font-mono text-slate-700 font-bold">g</td>
                        {!isReadOnly && (
                          <td className="p-3 text-center">
                            <button onClick={() => removeLine(idx)} className="p-1 text-rose-600 hover:bg-rose-50 rounded">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}

                  {/* Summary Cost & Percentage Row */}
                  <tr className="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-900 text-xs">
                    <td className="p-3" colSpan="2">
                      Total Formulation Summary
                    </td>
                    <td className="p-3 text-right font-mono text-slate-500">
                      —
                    </td>
                    <td className="p-3 text-right font-mono text-blue-800 text-sm">
                      PHP {materials.reduce((acc, m) => {
                        const pct = parseFloat(m.percentage) || 0;
                        const unitCostG = getCostPerGram(m);
                        const batchSize = parseFloat(activeVersion?.target_batch_size) || 100;
                        return acc + (pct / 100) * batchSize * unitCostG;
                      }, 0).toFixed(1)}
                    </td>
                    <td className="p-3 font-mono text-indigo-700">
                      {totalPct}%
                    </td>
                    <td className="p-3 text-right font-mono text-emerald-900 font-extrabold text-sm">
                      {parseFloat(activeVersion?.target_batch_size || 100).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} g
                    </td>
                    <td className="p-3" colSpan={isReadOnly ? 1 : 2}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Perfume Quality & Aging Specs (Matches Cosmetic Details Card) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-200 pb-2 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-blue-600" />
              Perfume Quality Parameters & Aging Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Target pH Range</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.target_ph}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, target_ph: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-slate-900 font-semibold disabled:bg-slate-100"
                  placeholder="e.g. 5.8 - 6.2"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Chilling Temperature (°C)</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.chilling_temp_c}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, chilling_temp_c: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-blue-800 font-bold disabled:bg-slate-100"
                  placeholder="e.g. 4°C"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Maceration Aging Duration (Days)</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.maceration_days}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, maceration_days: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-emerald-800 font-bold disabled:bg-slate-100"
                  placeholder="e.g. 14 Days"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Odor Profile / Olfactory Notes</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.odor_profile}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, odor_profile: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 disabled:bg-slate-100"
                  placeholder="e.g. Fresh citrus bergamot with warm vanilla musk"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Appearance & Clarity</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.appearance}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, appearance: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 disabled:bg-slate-100"
                  placeholder="e.g. Clear, transparent liquid without precipitation"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Filtration Status</label>
                <input
                  type="text"
                  disabled={isReadOnly}
                  value={perfumeDetails.filtration_status}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, filtration_status: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-emerald-800 font-semibold disabled:bg-slate-100"
                  placeholder="e.g. Filtered (0.2 micron filter)"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-slate-600 font-semibold mb-1">Compounding Instructions / Remarks</label>
                <textarea
                  rows={2}
                  disabled={isReadOnly}
                  value={perfumeDetails.remarks}
                  onChange={e => setPerfumeDetails({ ...perfumeDetails, remarks: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 disabled:bg-slate-100"
                  placeholder="e.g. Charge Ethyl Alcohol into vessel, premix Parfum with Peg-40, then add Fixative. Chill at 4°C for 24h before filtering."
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Edit Perfume Formula Details Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-4 sm:p-6 space-y-4 shadow-xl border border-slate-200 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-amber-500" />
                Edit Perfume Formula ({editFormulaData.code || 'PRF'})
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-slate-700 font-bold mb-1">Formula Code</label>
                  <input
                    type="text"
                    value={editFormulaData.code}
                    onChange={e => setEditFormulaData({ ...editFormulaData, code: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900 focus:bg-white focus:border-amber-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">Formula Name *</label>
                  <input
                    type="text"
                    required
                    value={editFormulaData.name}
                    onChange={e => setEditFormulaData({ ...editFormulaData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold text-slate-900 focus:bg-white focus:border-amber-600"
                    placeholder="e.g. Perfume Brand - Santal 33"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category / Brand Type</label>
                  <select
                    value={editFormulaData.category}
                    onChange={e => setEditFormulaData({ ...editFormulaData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-semibold"
                  >
                    <option value="Perfume Brand">Perfume Brand</option>
                    <option value="Perfume No-Brand">Perfume No-Brand</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Subcategory</label>
                  <select
                    value={editFormulaData.product_subcategory}
                    onChange={e => setEditFormulaData({ ...editFormulaData, product_subcategory: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-semibold"
                  >
                    <option value="Eau de Parfum (Concentrated)">Eau de Parfum (Concentrated)</option>
                    <option value="Eau de Parfum (Hydrated)">Eau de Parfum (Hydrated)</option>
                    <option value="Eau de Toilette">Eau de Toilette</option>
                    <option value="Body Mist / Cologne">Body Mist / Cologne</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Major Version</label>
                  <input
                    type="number"
                    min="1"
                    value={editFormulaData.majorVersion}
                    onChange={e => setEditFormulaData({ ...editFormulaData, majorVersion: parseInt(e.target.value, 10) || 1 })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Minor Version</label>
                  <input
                    type="number"
                    min="0"
                    value={editFormulaData.minorVersion}
                    onChange={e => setEditFormulaData({ ...editFormulaData, minorVersion: parseInt(e.target.value, 10) || 0 })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-bold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Revision Reason</label>
                <input
                  type="text"
                  value={editFormulaData.revisionReason}
                  onChange={e => setEditFormulaData({ ...editFormulaData, revisionReason: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900"
                  placeholder="e.g. Formula ratio adjustment or rename"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Ref. Batch Size</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={editFormulaData.targetBatchSize}
                    onChange={e => setEditFormulaData({ ...editFormulaData, targetBatchSize: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Batch Unit (UOM)</label>
                  <select
                    value={editFormulaData.targetBatchUom}
                    onChange={e => setEditFormulaData({ ...editFormulaData, targetBatchUom: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-semibold font-mono"
                  >
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="L">L</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleSaveEditFormula(true)}
                disabled={saving}
                className="w-full sm:w-auto px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-xl font-bold transition flex items-center justify-center gap-1.5 border border-amber-300"
                title="Save updates and enter full formulation workspace"
              >
                <span>Save & Formulate in Workspace</span>
                <span>→</span>
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveEditFormula(false)}
                  disabled={saving}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-bold transition shadow-xs disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create New Perfume Formula Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <form onSubmit={handleCreateNewFormula} className="bg-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-4 sm:p-6 space-y-4 shadow-xl border border-slate-200 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" /> Create New Perfume Formulation
              </h3>
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Perfume Formula Name *</label>
                <input
                  type="text"
                  required
                  value={newFormulaData.name}
                  onChange={e => setNewFormulaData({ ...newFormulaData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 font-bold focus:bg-white focus:border-amber-600"
                  placeholder="e.g. Perfume Brand - Rose Oud"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category / Brand Type *</label>
                  <select
                    value={newFormulaData.category}
                    onChange={e => setNewFormulaData({ ...newFormulaData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-bold"
                  >
                    <option value="Perfume Brand">Perfume Brand</option>
                    <option value="Perfume No-Brand">Perfume No-Brand</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Subcategory</label>
                  <select
                    value={newFormulaData.product_subcategory}
                    onChange={e => setNewFormulaData({ ...newFormulaData, product_subcategory: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-semibold"
                  >
                    <option value="Eau de Parfum (Concentrated)">Eau de Parfum (Concentrated)</option>
                    <option value="Eau de Parfum (Hydrated)">Eau de Parfum (Hydrated)</option>
                    <option value="Eau de Toilette">Eau de Toilette</option>
                    <option value="Body Mist / Cologne">Body Mist / Cologne</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Target Batch Size</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newFormulaData.targetBatchSize}
                    onChange={e => setNewFormulaData({ ...newFormulaData, targetBatchSize: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Unit of Measure</label>
                  <select
                    value={newFormulaData.targetBatchUom}
                    onChange={e => setNewFormulaData({ ...newFormulaData, targetBatchUom: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold text-slate-900"
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="g">Grams (g)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                {saving ? 'Creating...' : 'Create & Open Workspace'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
