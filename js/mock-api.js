// js/mock-api.js
console.log("MOCK API (Backend Fake) CARREGADA. Todas as chamadas 'fetch' serão interceptadas.");

// =======================================================
// 1. O "BANCO DE DADOS" FAKE
// =======================================================
function getDatabase() {
    const dbString = localStorage.getItem('fake_db');
    if (dbString) {
        try { return JSON.parse(dbString); } catch (e) {
            console.error("Falha ao ler o fake_db, resetando.", e);
            localStorage.removeItem('fake_db');
        }
    }
    const initialDB = {
        cursos: [ { id: 1, nome: "Análise e Desenvolvimento de Sistemas" }, { id: 2, nome: "Ciência da Computação" }, { id: 3, nome: "Engenharia de Software" } ],
        categorias: [ { id: 1, nome: "Ensino" }, { id: 2, nome: "Pesquisa" }, { id: 3, nome: "Extensão" } ],
        usuarios: [
            { id: 1, nome: "Maria Eduarda Schmidt", email: "maria.schmidt@aluno.fmp.edu.br", matricula: "2023001", cpf: "11111111111", password: "111", tipo: "ALUNO", fase: 3, curso_id: 1, curso: { id: 1, nome: "Análise e Desenvolvimento de Sistemas" } },
            { id: 2, nome: "Leonardo de Oliveira", email: "leo.oliveira@aluno.fmp.edu.br", matricula: "2023002", cpf: "22222222222", password: "222", tipo: "ALUNO", fase: 2, curso_id: 2, curso: { id: 2, nome: "Ciência da Computação" } },
            { id: 3, nome: "João Pedro Carvalho", email: "joao.carvalho@fmp.edu.br", matricula: "C045", cpf: "33333333333", password: "333", tipo: "COORDENADOR", curso_id: 1, curso_coordenado: { id: 1, nome: "Análise e Desenvolvimento de Sistemas" } },
            { id: 4, nome: "Carla Mendes", email: "carla.mendes@fmp.edu.br", matricula: "S082", cpf: "44444444444", password: "444", tipo: "SECRETARIA" },
            { id: 5, nome: "Admin do Sistema", email: "admin@fmp.edu.br", matricula: "A001", cpf: "55555555555", password: "555", tipo: "ADMINISTRADOR" }
        ],
        certificados: [
            // AQUI ESTÁ A CORREÇÃO (Data URI)
            {
                "id": 1,
                "requerente_id": 1,
                "requerente": { "id": 1, "nome": "Maria Eduarda Schmidt", "matricula": "2023001" },
                "categoria_id": 3,
                "categoria": "Extensão",
                "nome_certificado": "Palestra de IA na NUVEM",
                "instituicao": "Google Cloud",
                "data_emissao": "2025-10-20",
                "carga_horaria_solicitada": 20,
                "horas_validadas": 20,
                "status": "APROVADO",
                "observacao": "Excelente palestra, horas aprovadas.",
                "arquivo_url": "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvQ291bnQgMS9LaWRzIFsgMyAwIFIgXSA+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlIC9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXMgPDwvUHJvY1NldCBbL1BERiAvVGV4dF0vRm9udCA8PC9GMSAzIDIgUiA+PiA+Pi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ3Pj4Kc3RyZWFtCkJUCjUwIDc0MiBUZAovRjEgMTIgVGYKKFByb2JsZW0gY29ycmlnaWRvISlUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxMCAwMDAwMCBuIAowMDAwMDAwMDU5IDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAwIG4gCjAwMDAwMDAyNjcgMDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA1L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==",
                "created_at": "2025-10-22T10:00:00Z"
            },
            // 2. ENTREGUE (Pendente)
            {
                "id": 2,
                "requerente_id": 1,
                "requerente": { "id": 1, "nome": "Maria Eduarda Schmidt", "matricula": "2023001" },
                "categoria_id": 2,
                "categoria": "Pesquisa",
                "nome_certificado": "Artigo sobre Docker",
                "instituicao": "Revista FMP",
                "data_emissao": "2025-11-01",
                "carga_horaria_solicitada": 40,
                "horas_validadas": null,
                "status": "ENTREGUE",
                "observacao": null,
                "arquivo_url": "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvQ291bnQgMS9LaWRzIFsgMyAwIFIgXSA+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlIC9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXMgPDwvUHJvY1NldCBbL1BERiAvVGV4dF0vRm9udCA8PC9GMSAzIDIgUiA+PiA+Pi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ3Pj4Kc3RyZWFtCkJUCjUwIDc0MiBUZAovRjEgMTIgVGYKKFByb2JsZW0gY29ycmlnaWRvISlUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxMCAwMDAwMCBuIAowMDAwMDAwMDU5IDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAwIG4gCjAwMDAwMDAyNjcgMDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA1L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==",
                "created_at": "2025-11-02T14:30:00Z"
            },
            // 3. REPROVADO
            {
                "id": 3,
                "requerente_id": 1,
                "requerente": { "id": 1, "nome": "Maria Eduarda Schmidt", "matricula": "2023001" },
                "categoria_id": 1,
                "categoria": "Ensino",
                "nome_certificado": "Curso de Python",
                "instituicao": "Udemy",
                "data_emissao": "2025-01-15",
                "carga_horaria_solicitada": 30,
                "horas_validadas": 0,
                "status": "REPROVADO",
                "observacao": "Certificado fora da data de validade.",
                "arquivo_url": "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvQ291bnQgMS9LaWRzIFsgMyAwIFIgXSA+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlIC9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXMgPDwvUHJvY1NldCBbL1BERiAvVGV4dF0vRm9udCA8PC9GMSAzIDIgUiA+PiA+Pi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ3Pj4Kc3RyZWFtCkJUCjUwIDc0MiBUZAovRjEgMTIgVGYKKFByb2JsZW0gY29ycmlnaWRvISlUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxMCAwMDAwMCBuIAowMDAwMDAwMDU5IDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAwIG4gCjAwMDAwMDAyNjcgMDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA1L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==",
                "created_at": "2025-10-22T10:00:00Z"
            },
            // 4. APROVADO_COM_RESSALVAS (O que faltava)
            {
                "id": 4,
                "requerente_id": 1,
                "requerente": { "id": 1, "nome": "Maria Eduarda Schmidt", "matricula": "2023001" },
                "categoria_id": 3,
                "categoria": "Extensão",
                "nome_certificado": "Seminário de Banco de Dados",
                "instituicao": "Faculdade FMP",
                "data_emissao": "2025-05-10",
                "carga_horaria_solicitada": 20,
                "horas_validadas": 10,
                "status": "APROVADO_COM_RESSALVAS",
                "observacao": "Aprovado com 10h, pois o evento não se enquadra totalmente na categoria.",
                "arquivo_url": "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvQ291bnQgMS9LaWRzIFsgMyAwIFIgXSA+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlIC9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXMgPDwvUHJvY1NldCBbL1BERiAvVGV4dF0vRm9udCA8PC9GMSAzIDIgUiA+PiA+Pi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ3Pj4Kc3RyZWFtCkJUCjUwIDc0MiBUZAovRjEgMTIgVGYKKFByb2JsZW0gY29ycmlnaWRvISlUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxMCAwMDAwMCBuIAowMDAwMDAwMDU5IDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAwIG4gCjAwMDAwMDAyNjcgMDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA1L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==",
                "created_at": "2025-11-05T09:00:00Z"
            }       
        ]
    };
    localStorage.setItem('fake_db', JSON.stringify(initialDB));
    return initialDB;
}

function saveDatabase(db) {
    localStorage.setItem('fake_db', JSON.stringify(db));
}

// =======================================================
// 2. O "INTERCEPTADOR" DE FETCH
// =======================================================
const originalFetch = window.fetch;

window.fetch = async function (url, options) {
    let db = getDatabase();
    const method = options?.method || 'GET';
    let body = {};
    if (options?.body) {
        if (options.body instanceof FormData) {
            body = Object.fromEntries(options.body.entries());
        } else {
            try { body = JSON.parse(options.body); } catch (e) {}
        }
    }
    await new Promise(res => setTimeout(res, 500));
    function mockResponse(data, status = 200) {
        if (status >= 400) {
            return Promise.resolve({ ok: false, status: status, json: () => Promise.resolve(data) });
        }
        return Promise.resolve({ ok: true, status: status, json: () => Promise.resolve(data) });
    }

    // =======================================================
    // 3. AS "ROTAS" FAKES
    // =======================================================

    // ----- ROTA: Login (POST /api/auth/login) -----
    if (url.endsWith('/api/auth/login') && method === 'POST') {
        const { cpf, password } = body;
        const usuario = db.usuarios.find(u => u.cpf === cpf && u.password === password);
        if (usuario) {
            localStorage.setItem('authToken', 'fake-jwt-token-' + Date.now());
            localStorage.setItem('userData', JSON.stringify(usuario));
            return mockResponse({ access_token: 'fake-jwt-token-' + Date.now(), usuario: usuario });
        } else {
            return mockResponse({ message: 'CPF ou senha inválidos.' }, 401);
        }
    }
    
    // ----- ROTA: Pegar Usuários (GET /api/usuarios) -----
    if (url.includes('/api/usuarios') && method === 'GET' && !url.includes('/historico') && !url.includes('/progresso')) {
        const urlParams = new URL(url).searchParams;
        let usuarios = [...db.usuarios];
        if (urlParams.get('tipo')) {
            usuarios = usuarios.filter(u => u.tipo === urlParams.get('tipo'));
        }
        if (urlParams.get('nome')) {
            usuarios = usuarios.filter(u => u.nome.toLowerCase().includes(urlParams.get('nome').toLowerCase()));
        }
        return mockResponse({ data: usuarios });
    }
    
    // ----- ROTA: Pegar Categorias (GET /api/categorias) -----
    if (url.endsWith('/api/categorias') && method === 'GET') {
        return mockResponse({ data: db.categorias });
    }
    
    // ----- ROTA: Criar Categoria (POST /api/categorias) -----
    if (url.endsWith('/api/categorias') && method === 'POST') {
        const newCategory = { id: (Math.max(0, ...db.categorias.map(c => c.id))) + 1, nome: body.nome };
        db.categorias.push(newCategory);
        saveDatabase(db);
        return mockResponse(newCategory, 201);
    }
    
    // ----- ROTA: Deletar Categoria (DELETE /api/categorias/:id) -----
     if (url.includes('/api/categorias/') && method === 'DELETE') {
        const id = parseInt(url.split('/').pop());
        db.categorias = db.categorias.filter(c => c.id !== id);
        saveDatabase(db);
        return mockResponse({ message: 'Categoria deletada' });
    }
    
    // ----- ROTA: Pegar Cursos (GET /api/cursos) -----
    if (url.endsWith('/api/cursos') && method === 'GET') {
        return mockResponse({ data: db.cursos });
    }
    
    // ----- ROTA: (Corrigida) Pegar Certificados (GET /api/certificados) -----
    if (url.includes('/api/certificados') && method === 'GET' && !url.includes('/avaliacao')) {
        const urlParams = new URL(url).searchParams;
        let certificados = [];
        const statusParam = urlParams.get('status');
        if (statusParam === 'ENTREGUE') {
            certificados = db.certificados.filter(c => c.status === 'ENTREGUE');
        } else if (!statusParam) {
            const user = JSON.parse(localStorage.getItem('userData'));
            if (user) {
                certificados = db.certificados.filter(c => c.requerente_id === user.id);
            }
        }
        certificados.forEach(c => {
            c.requerente = db.usuarios.find(u => u.id === c.requerente_id);
        });
        return mockResponse({ data: certificados });
    }
    
    // ----- ROTA: Criar Certificado (POST /api/certificados) -----
    if (url.endsWith('/api/certificados') && method === 'POST') {
        const user = JSON.parse(localStorage.getItem('userData'));
        const newId = (Math.max(0, ...db.certificados.map(c => c.id))) + 1;
        const categoria = db.categorias.find(c => c.id == body.categoria_id);
        const newCertificado = {
            id: newId,
            requerente_id: user.id,
            requerente: { id: user.id, nome: user.nome, matricula: user.matricula },
            categoria_id: parseInt(body.categoria_id),
            categoria: categoria ? categoria.nome : 'N/A',
            nome_certificado: body.nome_certificado,
            instituicao: body.instituicao,
            data_emissao: body.data_emissao,
            carga_horaria_solicitada: parseInt(body.carga_horaria_solicitada),
            horas_validadas: null,
            status: 'ENTREGUE',
            observacao: null,
            // AQUI ESTÁ A MUDANÇA PARA O PDF EMBUTIDO
            arquivo_url: "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PC9UeXBlIC9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZSAvUGFnZXMvQ291bnQgMS9LaWRzIFsgMyAwIFIgXSA+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlIC9QYWdlL1BhcmVudCAyIDAgUi9SZXNvdXJjZXMgPDwvUHJvY1NldCBbL1BERiAvVGV4dF0vRm9udCA8PC9GMSAzIDIgUiA+PiA+Pi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ3Pj4Kc3RyZWFtCkJUCjUwIDc0MiBUZAovRjEgMTIgVGYKKFByb2JsZW0gY29ycmlnaWRvISlUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxMCAwMDAwMCBuIAowMDAwMDAwMDU5IDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAwIG4gCjAwMDAwMDAyNjcgMDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA1L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==",
            created_at: new Date().toISOString()
        };
        db.certificados.push(newCertificado);
        saveDatabase(db);
        return mockResponse(newCertificado, 201);
    }
    
    // ----- ROTA: Avaliar Certificado (POST /api/certificados/:id/avaliacao) -----
    if (url.includes('/api/certificados/') && url.endsWith('/avaliacao') && method === 'POST') {
        const id = parseInt(url.split('/')[url.split('/').length - 2]);
        const certificado = db.certificados.find(c => c.id === id);
        if (certificado) {
            certificado.status = body.status;
            certificado.horas_validadas = body.horas_validadas;
            certificado.observacao = body.observacao;
            saveDatabase(db);
            return mockResponse(certificado);
        } else {
            return mockResponse({ message: 'Certificado não encontrado' }, 404);
        }
    }

    // ----- ROTA: Histórico do Aluno (GET /api/usuarios/:id/historico) -----
    if (url.includes('/api/usuarios/') && url.endsWith('/historico') && method === 'GET') {
        const id = parseInt(url.split('/')[url.split('/').length - 2]);
        const certificados = db.certificados.filter(c => c.requerente_id === id);
        return mockResponse(certificados);
    }
    
    // ----- ROTA: Progresso do Aluno (GET /api/usuarios/:id/progresso) -----
    if (url.includes('/api/usuarios/') && url.endsWith('/progresso') && method === 'GET') {
        return mockResponse({ horas_necessarias: 200, total_horas_aprovadas: 120 });
    }

    // Rota não encontrada
    console.warn(`MOCK API: Rota não interceptada, passando para o fetch original: ${url}`);
    return originalFetch(url, options);
};