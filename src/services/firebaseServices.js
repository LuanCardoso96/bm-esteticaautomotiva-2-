import { db } from '../firebase/config';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';

// ========== AGENDAMENTOS ==========
export const createAgendamento = async (agendamentoData) => {
  try {
    const docRef = await addDoc(collection(db, 'agendamento'), {
      ...agendamentoData,
      created_at: Timestamp.now(),
      status: 'pendente'
    });
    console.log("Agendamento criado com sucesso:", docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    return { success: false, error: error.message };
  }
};

export const getAgendamentos = async () => {
  try {
    const querySnapshot = await getDocs(
      query(collection(db, 'agendamento'), orderBy('created_at', 'desc'))
    );
    const agendamentos = [];
    querySnapshot.forEach((doc) => {
      agendamentos.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: agendamentos };
  } catch (error) {
    console.error("Erro ao buscar agendamentos:", error);
    return { success: false, error: error.message };
  }
};

export const getAgendamentosByUser = async (userId) => {
  try {
    const q = query(
      collection(db, 'agendamento'), 
      where('cliente_uid', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    const agendamentos = [];
    querySnapshot.forEach((doc) => {
      agendamentos.push({ id: doc.id, ...doc.data() });
    });
    
    // Ordenar manualmente por created_at (mais recente primeiro)
    agendamentos.sort((a, b) => {
      const dateA = a.created_at?.toDate?.() || new Date(0);
      const dateB = b.created_at?.toDate?.() || new Date(0);
      return dateB - dateA;
    });
    
    console.log(`✅ Encontrados ${agendamentos.length} agendamentos para o usuário ${userId}`);
    return { success: true, data: agendamentos };
  } catch (error) {
    console.error("❌ Erro ao buscar agendamentos do usuário:", error);
    return { success: false, error: error.message, data: [] };
  }
};

export const updateAgendamento = async (id, data) => {
  try {
    const docRef = doc(db, 'agendamento', id);
    await updateDoc(docRef, {
      ...data,
      updated_at: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    return { success: false, error: error.message };
  }
};

export const deleteAgendamento = async (id) => {
  try {
    await deleteDoc(doc(db, 'agendamento', id));
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar agendamento:", error);
    return { success: false, error: error.message };
  }
};

// ========== USUÁRIOS/CLIENTES ==========
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'cliente'));
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: users };
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);
    return { success: false, error: error.message };
  }
};

export const updateUser = async (userId, data) => {
  try {
    const docRef = doc(db, 'cliente', userId);
    await updateDoc(docRef, {
      ...data,
      updated_at: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    return { success: false, error: error.message };
  }
};

// ========== CUPONS ==========
export const createCupom = async (cupomData) => {
  try {
    const docRef = await addDoc(collection(db, 'cupons'), {
      ...cupomData,
      created_at: Timestamp.now(),
      ativo: true
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Erro ao criar cupom:", error);
    return { success: false, error: error.message };
  }
};

export const getCupons = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'cupons'));
    const cupons = [];
    querySnapshot.forEach((doc) => {
      cupons.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: cupons };
  } catch (error) {
    console.error("Erro ao buscar cupons:", error);
    return { success: false, error: error.message };
  }
};

export const updateCupom = async (id, data) => {
  try {
    const docRef = doc(db, 'cupons', id);
    await updateDoc(docRef, {
      ...data,
      updated_at: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error("Erro ao atualizar cupom:", error);
    return { success: false, error: error.message };
  }
};

export const deleteCupom = async (id) => {
  try {
    await deleteDoc(doc(db, 'cupons', id));
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar cupom:", error);
    return { success: false, error: error.message };
  }
};

// ========== SERVIÇOS ==========
export const getServicos = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'servicos'));
    const servicos = [];
    querySnapshot.forEach((doc) => {
      servicos.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: servicos };
  } catch (error) {
    console.error("Erro ao buscar serviços:", error);
    return { success: false, error: error.message };
  }
};

export const createServico = async (servicoData) => {
  try {
    const docRef = await addDoc(collection(db, 'servicos'), {
      ...servicoData,
      created_at: Timestamp.now(),
      ativo: true
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Erro ao criar serviço:", error);
    return { success: false, error: error.message };
  }
};

export const updateServico = async (id, data) => {
  try {
    const docRef = doc(db, 'servicos', id);
    await updateDoc(docRef, data);
    return { success: true };
  } catch (error) {
    console.error("Erro ao atualizar serviço:", error);
    return { success: false, error: error.message };
  }
};

export const deleteServico = async (id) => {
  try {
    await deleteDoc(doc(db, 'servicos', id));
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar serviço:", error);
    return { success: false, error: error.message };
  }
};

