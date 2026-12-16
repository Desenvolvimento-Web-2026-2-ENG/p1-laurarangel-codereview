const STORAGE_KEY = 'painel_equipamentos';

const listaEl = document.getElementById('lista-equipamentos');
const campoNome = document.getElementById('campo-nome');
const campoLab = document.getElementById('campo-lab');
const campoResp = document.getElementById('campo-responsavel');
const btnRegistrar = document.getElementById('btn-registrar');

let equipamentos = [];

async function inicializarPainel() {
  const dadosLocais = localStorage.getItem(STORAGE_KEY);
  if (dadosLocais) {
    try {
      equipamentos = JSON.parse(dadosLocais);
      renderizarEquipamentos();
      return;
    } catch (erro) {
      console.warn('Erro ao interpretar dados do localStorage:', erro);
    }
  }

  try {
    const resp = await fetch('/api/equipamentos');
    equipamentos = await resp.json();
    renderizarEquipamentos();
  } catch (erro) {
    console.error('Falha ao carregar equipamentos:', erro);
  }
}

function renderizarEquipamentos() {
  listaEl.innerHTML = '';

  equipamentos.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'card-lab';
    card.innerHTML = `
      <h3 class="alerta-titulo">${item.nome}</h3>
      <p><strong>Laboratório:</strong> ${item.laboratorio}</p>
      <p><strong>Responsável:</strong> ${item.responsavel}</p>
    `;
    listaEl.appendChild(card);
  });
}

btnRegistrar.addEventListener('click', () => {
  const novoItem = {
    id: Date.now(),
    nome: campoNome.value,
    laboratorio: campoLab.value,
    responsavel: campoResp.value
  };

  equipamentos.push(novoItem);

  // Salva o inventário atualizado no navegador
  localStorage.setItem(STORAGE_KEY, equipamentos);

  renderizarEquipamentos();
  campoNome.value = '';
  campoLab.value = '';
  campoResp.value = '';
});

inicializarPainel();
