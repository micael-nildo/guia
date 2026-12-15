import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { INITIAL_BUDGET_ITEMS, INITIAL_GANTT_TASKS } from '../data/planningSeedData';
import { BudgetItem, GanttTask } from '../utils/planningLogic';

const LOCAL_TASKS_KEY = 'atlas_tecnico_gantt_tasks_v1';
const LOCAL_BUDGET_KEY = 'atlas_tecnico_budget_items_v1';

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveLocal<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function sanitizeId(raw: string): string {
  const clean = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return clean || `item-${Date.now()}`;
}

export interface PlanningStore {
  tasks: GanttTask[];
  budgetItems: BudgetItem[];
  user: User | null;
  authReady: boolean;
  cloudLoading: boolean;
  syncError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  seedCloudDefaults: () => Promise<void>;
  resetLocalDefaults: () => void;
  addTask: (task: Omit<GanttTask, 'id' | 'orderIndex'>) => Promise<void>;
  updateTask: (id: string, patch: Partial<Omit<GanttTask, 'id'>>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  reorderTasks: (orderedIds: string[]) => Promise<void>;
  addBudgetItem: (item: Omit<BudgetItem, 'id'>) => Promise<void>;
  updateBudgetItem: (id: string, patch: Partial<Omit<BudgetItem, 'id'>>) => Promise<void>;
  deleteBudgetItem: (id: string) => Promise<void>;
}

export function usePlanningStore(): PlanningStore {
  const [localTasks, setLocalTasks] = useState<GanttTask[]>(() =>
    readLocal<GanttTask[]>(LOCAL_TASKS_KEY, INITIAL_GANTT_TASKS)
  );
  const [localBudget, setLocalBudget] = useState<BudgetItem[]>(() =>
    readLocal<BudgetItem[]>(LOCAL_BUDGET_KEY, INITIAL_BUDGET_ITEMS)
  );

  const [cloudTasks, setCloudTasks] = useState<GanttTask[]>([]);
  const [cloudBudget, setCloudBudget] = useState<BudgetItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      setSyncError(null);
    });
    return unsub;
  }, []);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady || !uid) {
      setCloudLoading(false);
      return;
    }

    setCloudLoading(true);
    let tasksReady = false;
    let budgetReady = false;

    const tasksPath = `users/${uid}/ganttTasks`;
    const budgetPath = `users/${uid}/budgetItems`;

    const qTasks = query(
      collection(db, tasksPath),
      where('ownerId', '==', uid),
      limit(100)
    );
    const qBudget = query(
      collection(db, budgetPath),
      where('ownerId', '==', uid),
      limit(100)
    );

    const unsubTasks = onSnapshot(
      qTasks,
      (snap) => {
        const list: GanttTask[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            pillarId: data.pillarId,
            title: String(data.title ?? ''),
            phase: String(data.phase ?? ''),
            assignee: String(data.assignee ?? ''),
            startDate: String(data.startDate ?? '2026-01-01'),
            endDate: String(data.endDate ?? '2026-01-07'),
            progress: Number(data.progress ?? 0),
            status: data.status ?? 'nao_iniciada',
            orderIndex: Number(data.orderIndex ?? 0),
            notes: String(data.notes ?? ''),
          };
        });
        list.sort((a, b) => a.orderIndex - b.orderIndex);
        setCloudTasks(list);
        tasksReady = true;
        if (tasksReady && budgetReady) setCloudLoading(false);
      },
      (err) => {
        setCloudLoading(false);
        setSyncError('Erro ao sincronizar cronograma na nuvem.');
        try {
          handleFirestoreError(err, OperationType.LIST, tasksPath);
        } catch {
          // logged via handleFirestoreError
        }
      }
    );

    const unsubBudget = onSnapshot(
      qBudget,
      (snap) => {
        const list: BudgetItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            pillarId: data.pillarId,
            description: String(data.description ?? ''),
            category: data.category,
            unit: String(data.unit ?? 'un'),
            quantity: Number(data.quantity ?? 0),
            unitCost: Number(data.unitCost ?? 0),
            actualCost: Number(data.actualCost ?? 0),
            status: data.status ?? 'planejado',
            supplier: String(data.supplier ?? ''),
          };
        });
        setCloudBudget(list);
        budgetReady = true;
        if (tasksReady && budgetReady) setCloudLoading(false);
      },
      (err) => {
        setCloudLoading(false);
        setSyncError('Erro ao sincronizar orçamento na nuvem.');
        try {
          handleFirestoreError(err, OperationType.LIST, budgetPath);
        } catch {
          // logged via handleFirestoreError
        }
      }
    );

    return () => {
      unsubTasks();
      unsubBudget();
    };
  }, [authReady, uid]);

  const tasks = uid ? cloudTasks : localTasks;
  const budgetItems = uid ? cloudBudget : localBudget;

  const signInWithGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Falha ao autenticar com Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setSyncError('Não foi possível conectar a conta Google neste navegador.');
      }
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setSyncError(null);
    await signOut(auth);
  }, []);

  const seedCloudDefaults = useCallback(async () => {
    if (!uid) return;
    setSyncError(null);
    const batch = writeBatch(db);
    const tasksToSeed = localTasks.length > 0 ? localTasks : INITIAL_GANTT_TASKS;
    const budgetToSeed = localBudget.length > 0 ? localBudget : INITIAL_BUDGET_ITEMS;

    tasksToSeed.forEach((t, idx) => {
      const id = sanitizeId(t.id);
      batch.set(doc(db, `users/${uid}/ganttTasks`, id), {
        ownerId: uid,
        pillarId: t.pillarId,
        title: t.title.trim().slice(0, 140),
        phase: t.phase.trim().slice(0, 60),
        assignee: t.assignee.trim().slice(0, 60),
        startDate: t.startDate,
        endDate: t.endDate >= t.startDate ? t.endDate : t.startDate,
        progress: Math.min(100, Math.max(0, Math.round(t.progress))),
        status: t.status,
        orderIndex: idx,
        notes: t.notes.trim().slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    budgetToSeed.forEach((b) => {
      const id = sanitizeId(b.id);
      batch.set(doc(db, `users/${uid}/budgetItems`, id), {
        ownerId: uid,
        pillarId: b.pillarId,
        description: b.description.trim().slice(0, 140),
        category: b.category,
        unit: b.unit.trim().slice(0, 24),
        quantity: Math.max(0, Number(b.quantity) || 0),
        unitCost: Math.max(0, Number(b.unitCost) || 0),
        actualCost: Math.max(0, Number(b.actualCost) || 0),
        status: b.status,
        supplier: b.supplier.trim().slice(0, 80),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    try {
      await batch.commit();
    } catch (err) {
      setSyncError('Erro ao enviar plano inicial para o Firestore.');
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
    }
  }, [uid, localTasks, localBudget]);

  const resetLocalDefaults = useCallback(() => {
    setLocalTasks(INITIAL_GANTT_TASKS);
    setLocalBudget(INITIAL_BUDGET_ITEMS);
    saveLocal(LOCAL_TASKS_KEY, INITIAL_GANTT_TASKS);
    saveLocal(LOCAL_BUDGET_KEY, INITIAL_BUDGET_ITEMS);
  }, []);

  const addTask = useCallback(
    async (input: Omit<GanttTask, 'id' | 'orderIndex'>) => {
      const id = sanitizeId(`tsk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
      const nextOrder = tasks.length;
      const cleanTask: GanttTask = {
        ...input,
        id,
        title: input.title.trim().slice(0, 140),
        phase: input.phase.trim().slice(0, 60),
        assignee: input.assignee.trim().slice(0, 60),
        notes: input.notes.trim().slice(0, 500),
        progress: Math.min(100, Math.max(0, Math.round(input.progress))),
        orderIndex: nextOrder,
      };

      if (!uid) {
        setLocalTasks((prev) => {
          const next = [...prev, cleanTask];
          saveLocal(LOCAL_TASKS_KEY, next);
          return next;
        });
        return;
      }

      const path = `users/${uid}/ganttTasks/${id}`;
      try {
        await setDoc(doc(db, `users/${uid}/ganttTasks`, id), {
          ownerId: uid,
          pillarId: cleanTask.pillarId,
          title: cleanTask.title,
          phase: cleanTask.phase,
          assignee: cleanTask.assignee,
          startDate: cleanTask.startDate,
          endDate: cleanTask.endDate,
          progress: cleanTask.progress,
          status: cleanTask.status,
          orderIndex: cleanTask.orderIndex,
          notes: cleanTask.notes,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        setSyncError('Não foi possível salvar a nova tarefa na nuvem.');
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [uid, tasks.length]
  );

  const updateTask = useCallback(
    async (id: string, patch: Partial<Omit<GanttTask, 'id'>>) => {
      if (!uid) {
        setLocalTasks((prev) => {
          const next = prev.map((t) => (t.id === id ? { ...t, ...patch } : t));
          saveLocal(LOCAL_TASKS_KEY, next);
          return next;
        });
        return;
      }

      const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.pillarId !== undefined) payload.pillarId = patch.pillarId;
      if (patch.title !== undefined) payload.title = patch.title.trim().slice(0, 140);
      if (patch.phase !== undefined) payload.phase = patch.phase.trim().slice(0, 60);
      if (patch.assignee !== undefined) payload.assignee = patch.assignee.trim().slice(0, 60);
      if (patch.startDate !== undefined) payload.startDate = patch.startDate;
      if (patch.endDate !== undefined) payload.endDate = patch.endDate;
      if (patch.progress !== undefined)
        payload.progress = Math.min(100, Math.max(0, Math.round(patch.progress)));
      if (patch.status !== undefined) payload.status = patch.status;
      if (patch.orderIndex !== undefined) payload.orderIndex = patch.orderIndex;
      if (patch.notes !== undefined) payload.notes = patch.notes.trim().slice(0, 500);

      const path = `users/${uid}/ganttTasks/${id}`;
      try {
        await updateDoc(doc(db, `users/${uid}/ganttTasks`, id), payload);
      } catch (err) {
        setSyncError('Não foi possível atualizar a tarefa na nuvem.');
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [uid]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      if (!uid) {
        setLocalTasks((prev) => {
          const next = prev.filter((t) => t.id !== id).map((t, i) => ({ ...t, orderIndex: i }));
          saveLocal(LOCAL_TASKS_KEY, next);
          return next;
        });
        return;
      }

      const path = `users/${uid}/ganttTasks/${id}`;
      try {
        await deleteDoc(doc(db, `users/${uid}/ganttTasks`, id));
      } catch (err) {
        setSyncError('Não foi possível remover a tarefa da nuvem.');
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [uid]
  );

  const reorderTasks = useCallback(
    async (orderedIds: string[]) => {
      const rank = new Map(orderedIds.map((id, idx) => [id, idx]));
      if (!uid) {
        setLocalTasks((prev) => {
          const next = prev
            .map((t) => ({ ...t, orderIndex: rank.get(t.id) ?? t.orderIndex }))
            .sort((a, b) => a.orderIndex - b.orderIndex);
          saveLocal(LOCAL_TASKS_KEY, next);
          return next;
        });
        return;
      }

      const batch = writeBatch(db);
      orderedIds.forEach((id, idx) => {
        batch.update(doc(db, `users/${uid}/ganttTasks`, id), {
          orderIndex: idx,
          updatedAt: serverTimestamp(),
        });
      });
      try {
        await batch.commit();
      } catch (err) {
        setSyncError('Erro ao reordenar tarefas na nuvem.');
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}/ganttTasks`);
      }
    },
    [uid]
  );

  const addBudgetItem = useCallback(
    async (input: Omit<BudgetItem, 'id'>) => {
      const id = sanitizeId(`bdg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
      const cleanItem: BudgetItem = {
        ...input,
        id,
        description: input.description.trim().slice(0, 140),
        unit: input.unit.trim().slice(0, 24),
        supplier: input.supplier.trim().slice(0, 80),
        quantity: Math.max(0, Number(input.quantity) || 0),
        unitCost: Math.max(0, Number(input.unitCost) || 0),
        actualCost: Math.max(0, Number(input.actualCost) || 0),
      };

      if (!uid) {
        setLocalBudget((prev) => {
          const next = [...prev, cleanItem];
          saveLocal(LOCAL_BUDGET_KEY, next);
          return next;
        });
        return;
      }

      const path = `users/${uid}/budgetItems/${id}`;
      try {
        await setDoc(doc(db, `users/${uid}/budgetItems`, id), {
          ownerId: uid,
          pillarId: cleanItem.pillarId,
          description: cleanItem.description,
          category: cleanItem.category,
          unit: cleanItem.unit,
          quantity: cleanItem.quantity,
          unitCost: cleanItem.unitCost,
          actualCost: cleanItem.actualCost,
          status: cleanItem.status,
          supplier: cleanItem.supplier,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        setSyncError('Não foi possível adicionar o item de orçamento na nuvem.');
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [uid]
  );

  const updateBudgetItem = useCallback(
    async (id: string, patch: Partial<Omit<BudgetItem, 'id'>>) => {
      if (!uid) {
        setLocalBudget((prev) => {
          const next = prev.map((b) => (b.id === id ? { ...b, ...patch } : b));
          saveLocal(LOCAL_BUDGET_KEY, next);
          return next;
        });
        return;
      }

      const current = cloudBudget.find((b) => b.id === id);
      const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.pillarId !== undefined) payload.pillarId = patch.pillarId;
      if (patch.description !== undefined) payload.description = patch.description.trim().slice(0, 140);
      if (patch.category !== undefined) payload.category = patch.category;
      if (patch.unit !== undefined) payload.unit = patch.unit.trim().slice(0, 24);
      if (patch.quantity !== undefined) payload.quantity = Math.max(0, Number(patch.quantity) || 0);
      if (patch.unitCost !== undefined) payload.unitCost = Math.max(0, Number(patch.unitCost) || 0);
      if (patch.actualCost !== undefined) payload.actualCost = Math.max(0, Number(patch.actualCost) || 0);
      if (patch.status !== undefined) payload.status = patch.status;
      if (patch.supplier !== undefined) payload.supplier = patch.supplier.trim().slice(0, 80);

      // If item was 'pago' and user edits quantity/unitCost directly, reopen to 'aprovado' to honor rule integrity
      if (
        current?.status === 'pago' &&
        patch.status === undefined &&
        (patch.quantity !== undefined || patch.unitCost !== undefined)
      ) {
        payload.status = 'aprovado';
      }

      const path = `users/${uid}/budgetItems/${id}`;
      try {
        await updateDoc(doc(db, `users/${uid}/budgetItems`, id), payload);
      } catch (err) {
        setSyncError('Não foi possível atualizar o item de orçamento na nuvem.');
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [uid, cloudBudget]
  );

  const deleteBudgetItem = useCallback(
    async (id: string) => {
      if (!uid) {
        setLocalBudget((prev) => {
          const next = prev.filter((b) => b.id !== id);
          saveLocal(LOCAL_BUDGET_KEY, next);
          return next;
        });
        return;
      }

      const path = `users/${uid}/budgetItems/${id}`;
      try {
        await deleteDoc(doc(db, `users/${uid}/budgetItems`, id));
      } catch (err) {
        setSyncError('Não foi possível excluir o item de orçamento na nuvem.');
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [uid]
  );

  return {
    tasks,
    budgetItems,
    user,
    authReady,
    cloudLoading,
    syncError,
    signInWithGoogle,
    signOutUser,
    seedCloudDefaults,
    resetLocalDefaults,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    addBudgetItem,
    updateBudgetItem,
    deleteBudgetItem,
  };
}
