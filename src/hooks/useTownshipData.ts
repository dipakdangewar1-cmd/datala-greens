import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { PLOTS_DATA, PlotStaticData, PlotStatus, PROJECT_INFO } from '../data/layoutData';

export interface LivePlot extends PlotStaticData {
  status: PlotStatus;
  ratePerSqFt: number;
  notes: string;
}

export interface LiveProjectSettings {
  projectName: string;
  whatsappNumber: string;
  phoneNumber: string;
}

export interface SiteInquiryItem {
  id: string;
  buyerName: string;
  buyerPhone: string;
  plotNumber: number;
  message: string;
  createdAtLabel: string;
}

interface PlotOverrideDoc {
  plotNumber: number;
  status: PlotStatus;
  ratePerSqFt: number;
  notes?: string;
}

export function useTownshipData() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [overrides, setOverrides] = useState<Record<number, PlotOverrideDoc>>({});
  const [loadingPlots, setLoadingPlots] = useState(true);
  const [settings, setSettings] = useState<LiveProjectSettings>({
    projectName: PROJECT_INFO.name,
    whatsappNumber: PROJECT_INFO.whatsappNumber,
    phoneNumber: PROJECT_INFO.phoneNumber,
  });
  const [inquiries, setInquiries] = useState<SiteInquiryItem[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Track auth state and admin privilege
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      const isBootstrapped =
        Boolean(currentUser.emailVerified) &&
        currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

      if (isBootstrapped) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminDoc.exists() && Boolean(currentUser.emailVerified));
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  // Real-time public subscription to plot status overrides
  useEffect(() => {
    const plotsPath = 'plots';
    const q = query(
      collection(db, plotsPath),
      where('plotNumber', '>=', 1),
      where('plotNumber', '<=', 59),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const map: Record<number, PlotOverrideDoc> = {};
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as PlotOverrideDoc;
          if (typeof data.plotNumber === 'number') {
            map[data.plotNumber] = data;
          }
        });
        setOverrides(map);
        setLoadingPlots(false);
      },
      (error) => {
        console.warn('Live plot listener fallback to CAD defaults:', error.message);
        setLoadingPlots(false);
      }
    );

    return unsubscribe;
  }, []);

  // Load editable public project settings once on mount
  useEffect(() => {
    let active = true;
    async function loadSettings() {
      try {
        const snap = await getDoc(doc(db, 'settings', 'main'));
        if (active && snap.exists()) {
          const d = snap.data();
          const savedWa = typeof d.whatsappNumber === 'string' ? d.whatsappNumber : '';
          const savedPhone = typeof d.phoneNumber === 'string' ? d.phoneNumber : '';
          setSettings({
            projectName: typeof d.projectName === 'string' ? d.projectName : PROJECT_INFO.name,
            whatsappNumber:
              savedWa && savedWa !== '918390000007' ? savedWa : PROJECT_INFO.whatsappNumber,
            phoneNumber:
              savedPhone && !savedPhone.includes('83900') ? savedPhone : PROJECT_INFO.phoneNumber,
          });
        }
      } catch {
        // Keep default PDF settings if not yet created
      }
    }
    void loadSettings();
    return () => {
      active = false;
    };
  }, []);

  // Merge exact CAD static data with live Firestore overrides
  const plots: LivePlot[] = useMemo(() => {
    return PLOTS_DATA.map((p) => {
      const ov = overrides[p.plotNumber];
      return {
        ...p,
        status: ov?.status ?? p.defaultStatus,
        ratePerSqFt: ov?.ratePerSqFt ?? p.defaultRatePerSqFt,
        notes: ov?.notes ?? '',
      };
    });
  }, [overrides]);

  const counts = useMemo(() => {
    let available = 0;
    let booked = 0;
    let sold = 0;
    for (const p of plots) {
      if (p.status === 'available') available += 1;
      else if (p.status === 'booked') booked += 1;
      else sold += 1;
    }
    return { available, booked, sold, total: plots.length };
  }, [plots]);

  const updatePlot = useCallback(
    async (plotNumber: number, status: PlotStatus, ratePerSqFt: number, notes: string) => {
      if (!auth.currentUser) throw new Error('Sign in as admin to update plots.');
      const cleanRate = Math.min(50000, Math.max(100, Math.round(ratePerSqFt)));
      const cleanNotes = notes.trim().slice(0, 240);
      const docId = `plot-${plotNumber}`;
      const path = `plots/${docId}`;
      try {
        await setDoc(doc(db, 'plots', docId), {
          plotNumber,
          status,
          ratePerSqFt: cleanRate,
          notes: cleanNotes,
          updatedAt: serverTimestamp(),
          updatedBy: auth.currentUser.uid,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    []
  );

  const updateProjectSettings = useCallback(async (next: LiveProjectSettings) => {
    if (!auth.currentUser) throw new Error('Sign in as admin to update settings.');
    const cleanName = next.projectName.trim().slice(0, 80);
    const cleanWa = next.whatsappNumber.replace(/\D/g, '').slice(0, 15);
    const cleanPhone = next.phoneNumber.trim().slice(0, 24);
    if (cleanName.length < 2) throw new Error('Project name must be at least 2 characters.');
    if (!/^[0-9]{10,15}$/.test(cleanWa)) {
      throw new Error('WhatsApp number must contain 10 to 15 digits (include country code, e.g. 918208286141).');
    }
    if (cleanPhone.length < 8) throw new Error('Phone number must be at least 8 characters.');

    const path = 'settings/main';
    try {
      await setDoc(doc(db, 'settings', 'main'), {
        projectName: cleanName,
        whatsappNumber: cleanWa,
        phoneNumber: cleanPhone,
        updatedAt: serverTimestamp(),
        updatedBy: auth.currentUser.uid,
      });
      setSettings({
        projectName: cleanName,
        whatsappNumber: cleanWa,
        phoneNumber: cleanPhone,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  const submitInquiry = useCallback(
    async (buyerName: string, buyerPhone: string, plotNumber: number, message: string) => {
      const cleanName = buyerName.trim().slice(0, 80);
      const cleanPhone = buyerPhone.trim().slice(0, 20);
      const cleanMsg = message.trim().slice(0, 400);

      if (cleanName.length < 2) throw new Error('Please enter your full name.');
      if (!/^[+0-9\s-]{8,20}$/.test(cleanPhone)) {
        throw new Error('Please enter a valid phone number.');
      }

      const id = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const path = `inquiries/${id}`;
      try {
        await setDoc(doc(db, 'inquiries', id), {
          buyerName: cleanName,
          buyerPhone: cleanPhone,
          plotNumber: Math.max(0, Math.min(59, plotNumber)),
          message: cleanMsg,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  const loadInquiries = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingInquiries(true);
    const path = 'inquiries';
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      const items: SiteInquiryItem[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
        return {
          id: d.id,
          buyerName: String(data.buyerName ?? ''),
          buyerPhone: String(data.buyerPhone ?? ''),
          plotNumber: Number(data.plotNumber ?? 0),
          message: String(data.message ?? ''),
          createdAtLabel: ts
            ? ts.toLocaleString('en-IN', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })
            : 'Just now',
        };
      });
      setInquiries(items);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingInquiries(false);
    }
  }, [isAdmin]);

  const removeInquiry = useCallback(async (id: string) => {
    const path = `inquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  return {
    user,
    authReady,
    isAdmin,
    plots,
    counts,
    loadingPlots,
    settings,
    inquiries,
    loadingInquiries,
    updatePlot,
    updateProjectSettings,
    submitInquiry,
    loadInquiries,
    removeInquiry,
  };
}
